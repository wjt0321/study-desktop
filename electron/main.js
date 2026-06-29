import { app, BrowserWindow, dialog } from 'electron'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import fs from 'fs'

const earlyLogPath = app.isPackaged
  ? path.join(path.dirname(process.execPath), '..', 'electron-main.log')
  : path.join(process.cwd(), 'electron-main-early.log')

function writeEarlyLog(...parts) {
  const line = `[${new Date().toISOString()}] ${parts.map((part) => {
    if (part instanceof Error) return `${part.name}: ${part.message}\n${part.stack ?? ''}`
    if (typeof part === 'object') return JSON.stringify(part)
    return String(part)
  }).join(' ')}\n`
  try {
    fs.appendFileSync(earlyLogPath, line, 'utf-8')
  } catch {
    // ignore
  }
}

process.on('uncaughtException', (error) => {
  writeEarlyLog('[uncaughtException]', error)
})

process.on('unhandledRejection', (reason) => {
  writeEarlyLog('[unhandledRejection]', reason)
})

writeEarlyLog('[bootstrap] electron main loaded')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isDev = !app.isPackaged

const gotSingleInstanceLock = app.requestSingleInstanceLock()
if (!gotSingleInstanceLock) {
  writeEarlyLog('[bootstrap] second instance detected, quitting')
  app.quit()
}

const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000

let mainWindow = null
let serverHandle = null
let isQuitting = false
let serverPort = DEFAULT_PORT
let logFilePath = earlyLogPath

function getDataDir() {
  const dataDir = path.join(app.getPath('userData'), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  return dataDir
}

function getDbPath() {
  return path.join(getDataDir(), 'study.db')
}

function logMessage(...parts) {
  const line = `[${new Date().toISOString()}] ${parts.map((part) => {
    if (part instanceof Error) return `${part.name}: ${part.message}\n${part.stack ?? ''}`
    if (typeof part === 'object') return JSON.stringify(part)
    return String(part)
  }).join(' ')}\n`
  try {
    fs.appendFileSync(logFilePath, line, 'utf-8')
  } catch {
    // ignore logging errors
  }
  console.log(...parts)
}

function getServerEnv() {
  return {
    ...process.env,
    NODE_ENV: 'production',
    LOCAL_MODE: 'true',
    DATABASE_URL: getDbPath(),
    PORT: String(serverPort),
  }
}

function getPingUrl() {
  return `http://localhost:${serverPort}/api/trpc/ping`
}

function getAppUrl() {
  return `http://localhost:${serverPort}`
}

function getProjectRoot() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'app.asar')
  }
  // electron/main.js lives in project-root/electron/
  return path.join(__dirname, '..')
}

async function startServer() {
  if (serverHandle) {
    logMessage('[electron] server already running')
    return
  }

  const serverPath = path.join(getProjectRoot(), 'dist', 'boot.js')
  logMessage('[electron] startServer serverPath=', serverPath)
  if (!fs.existsSync(serverPath)) {
    const error = `Server bundle not found: ${serverPath}`
    dialog.showErrorBox('启动失败', error)
    throw new Error(error)
  }

  const moduleUrl = pathToFileURL(serverPath).href
  const bootModule = await import(moduleUrl)
  const honoApp = bootModule.default
  if (!honoApp?.fetch) {
    throw new Error('Invalid server module: default export is not a Hono app')
  }

  const { serve } = await import('@hono/node-server')
  const { serveStatic } = await import('@hono/node-server/serve-static')
  const staticRoot = path.join(getProjectRoot(), 'dist', 'public')
  const indexPath = path.join(staticRoot, 'index.html')
  logMessage('[electron] staticRoot=', staticRoot)
  logMessage('[electron] indexPath=', indexPath)

  if (!fs.existsSync(staticRoot)) {
    const error = `static root not found: ${staticRoot}`
    dialog.showErrorBox('启动失败', error)
    throw new Error(error)
  }

  if (!fs.existsSync(indexPath)) {
    const error = `index.html not found: ${indexPath}`
    dialog.showErrorBox('启动失败', error)
    throw new Error(error)
  }

  honoApp.get('/', (c) => {
    const content = fs.readFileSync(indexPath, 'utf-8')
    return c.html(content)
  })

  honoApp.use('*', serveStatic({ root: staticRoot }))

  honoApp.notFound((c) => {
    const accept = c.req.header('accept') ?? ''
    if (!accept.includes('text/html')) {
      return c.json({ error: 'Not Found' }, 404)
    }
    const content = fs.readFileSync(indexPath, 'utf-8')
    return c.html(content)
  })

  for (let port = DEFAULT_PORT; port < DEFAULT_PORT + 20; port += 1) {
    const originalEnv = { ...process.env }
    serverPort = port
    Object.assign(process.env, getServerEnv())

    try {
      serverHandle = serve({ fetch: honoApp.fetch, port: serverPort }, (info) => {
        logMessage(`[electron] embedded server running on http://localhost:${info.port}/`)
      })
      logMessage('[electron] serve() returned handle on port', serverPort)
      return
    } catch (error) {
      process.env = originalEnv
      if (error && error.code === 'EADDRINUSE') {
        logMessage(`[electron] port ${port} is busy, trying next port`)
        continue
      }
      logMessage('[electron] startServer failed with error', error)
      throw error
    } finally {
      if (!serverHandle) {
        process.env = originalEnv
      }
    }
  }

  throw new Error(`No available port found between ${DEFAULT_PORT} and ${DEFAULT_PORT + 19}`)
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(getPingUrl(), { signal: AbortSignal.timeout(1000) })
      if (res.ok) {
        logMessage('[electron] server ready on', getPingUrl())
        return
      }
    } catch {
      // not ready yet
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error(`Server did not become ready within ${timeoutMs}ms`)
}

function stopServer() {
  return new Promise((resolve) => {
    if (!serverHandle) {
      resolve()
      return
    }

    const handle = serverHandle
    serverHandle = null

    try {
      handle.close?.(() => resolve())
      setTimeout(resolve, 2000)
    } catch {
      resolve()
    }
  })
}

async function quitGracefully() {
  if (isQuitting) return
  isQuitting = true
  logMessage('[electron] quitting gracefully...')
  await stopServer()
  app.quit()
}

function getIconPath() {
  const root = getProjectRoot()
  if (process.platform === 'win32') {
    const ico = path.join(root, 'public', 'app-icon.ico')
    if (fs.existsSync(ico)) return ico
  }
  const png = path.join(root, 'public', 'app-icon.png')
  if (fs.existsSync(png)) return png
  return undefined
}

function createWindow() {
  if (mainWindow) {
    mainWindow.focus()
    return
  }

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    icon: getIconPath(),
    title: '四升五暑期学习',
    show: true,
    autoHideMenuBar: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      devTools: isDev,
    },
  })

  logMessage('[electron] window-created')

  mainWindow.once('ready-to-show', () => {
    logMessage('[electron] ready-to-show')
    mainWindow.show()
    mainWindow.focus()
  })

  setTimeout(() => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      logMessage('[electron] force-show-timeout')
      mainWindow.show()
      mainWindow.focus()
    }
  }, 1500)

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL) => {
    const message = `did-fail-load: ${errorCode} ${errorDescription} ${validatedURL}`
    logMessage('[electron]', message)
    dialog.showErrorBox('页面加载失败', message)
  })

  mainWindow.webContents.on('render-process-gone', (_event, details) => {
    logMessage('[electron] render-process-gone', details)
    dialog.showErrorBox('页面进程异常退出', JSON.stringify(details))
  })

  mainWindow.on('show', () => {
    logMessage('[electron] window show')
  })

  mainWindow.on('hide', () => {
    logMessage('[electron] window hide')
  })

  mainWindow.on('focus', () => {
    logMessage('[electron] window focus')
  })

  mainWindow.on('blur', () => {
    logMessage('[electron] window blur')
  })

  mainWindow.on('minimize', () => {
    logMessage('[electron] window minimize')
  })

  mainWindow.on('restore', () => {
    logMessage('[electron] window restore')
  })

  const indexPath = isDev
    ? path.join(getProjectRoot(), 'dist', 'public', 'index.html')
    : path.join(getProjectRoot(), 'dist', 'public', 'index.html')

  logMessage('[electron] loading file:', indexPath)
  mainWindow.loadFile(indexPath).catch((err) => {
    logMessage('[electron] loadFile failed', err)
    dialog.showErrorBox('加载失败', String(err.message ?? err))
  })

  mainWindow.on('close', async (event) => {
    if (isQuitting) return
    event.preventDefault()

    const result = await dialog.showMessageBox(mainWindow, {
      type: 'question',
      buttons: ['确认关闭', '取消'],
      defaultId: 1,
      cancelId: 1,
      title: '确认关闭',
      message: '确定要关闭学习助手吗？',
      detail: '关闭后将同步停止本地服务并保存数据，未保存的进度可能会丢失。',
    })

    if (result.response === 0) {
      await quitGracefully()
    }
  })

  mainWindow.on('closed', () => {
    logMessage('[electron] window closed')
    mainWindow = null
  })
}

app.on('second-instance', () => {
  logMessage('[electron] second-instance')
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.focus()
  }
})

app.whenReady().then(async () => {
  try {
    if (!isDev) {
      await startServer()
      await waitForServer()
    }
    createWindow()
  } catch (error) {
    logMessage('[electron] failed to start', error)
    dialog.showErrorBox('启动失败', error instanceof Error ? error.message : String(error))
    app.quit()
  }
})

app.on('window-all-closed', () => {
  logMessage('[electron] window-all-closed')
  if (process.platform !== 'darwin') {
    quitGracefully()
  }
})

app.on('activate', () => {
  logMessage('[electron] activate')
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.on('before-quit', (event) => {
  if (!isQuitting) {
    logMessage('[electron] before-quit intercepted')
    event.preventDefault()
    quitGracefully()
  }
})
