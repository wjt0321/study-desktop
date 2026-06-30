import { app, BrowserWindow, dialog } from 'electron'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import fs from 'fs'
import { serve } from '@hono/node-server'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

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

const gotSingleInstanceLock = app.requestSingleInstanceLock()
if (!gotSingleInstanceLock) {
  writeEarlyLog('[bootstrap] second instance detected, quitting')
  app.quit()
}

const isDev = !app.isPackaged

let mainWindow = null
let server = null
let serverPort = 3000
let isQuitting = false
let logFilePath = earlyLogPath

function getProjectRoot() {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, 'app.asar')
  }
  // electron/main.js lives in project-root/electron/
  return path.join(__dirname, '..')
}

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

async function startServer() {
  const serverPath = path.join(getProjectRoot(), 'dist', 'boot.js')
  logMessage('[electron] server bundle path=', serverPath)

  if (!fs.existsSync(serverPath)) {
    const error = `后端服务文件不存在：${serverPath}\n请先执行 pnpm build`
    dialog.showErrorBox('启动失败', error)
    throw new Error(error)
  }

  // Set production env BEFORE importing the server bundle so env.ts picks it up.
  process.env.NODE_ENV = 'production'
  process.env.LOCAL_MODE = 'true'
  process.env.DATABASE_URL = getDbPath()

  const bootModule = await import(pathToFileURL(serverPath).href)
  const bootApp = bootModule.default
  const { findAvailablePort, serveStaticFiles, registerShutdown, runMigrations } = bootModule

  if (runMigrations) {
    await runMigrations()
    logMessage('[electron] database migrations applied')
  }

  if (!bootApp?.fetch) {
    throw new Error('Invalid server module: default export is not a Hono app')
  }

  const staticRoot = path.join(getProjectRoot(), 'dist', 'public')
  if (!fs.existsSync(staticRoot)) {
    const error = `静态资源目录不存在：${staticRoot}`
    dialog.showErrorBox('启动失败', error)
    throw new Error(error)
  }
  serveStaticFiles(bootApp, staticRoot)

  serverPort = await findAvailablePort(3000)
  logMessage('[electron] chosen port', serverPort)

  await new Promise((resolve, reject) => {
    let resolved = false
    server = serve(
      { fetch: bootApp.fetch, port: serverPort, hostname: '127.0.0.1' },
      (info) => {
        if (!resolved) {
          resolved = true
          logMessage(`[electron] server running on http://localhost:${info.port}/`)
          resolve()
        }
      },
    )
    server.once('error', (error) => {
      if (!resolved) {
        resolved = true
        reject(error)
      }
    })
  })

  registerShutdown?.(() => {
    if (isQuitting) return
    isQuitting = true
    logMessage('[electron] shutdown requested from renderer')
    stopServer().then(() => app.quit())
  })
}

function stopServer() {
  return new Promise((resolve) => {
    if (!server) {
      resolve()
      return
    }
    const handle = server
    server = null
    let resolved = false
    const done = () => {
      if (!resolved) {
        resolved = true
        resolve()
      }
    }
    try {
      handle.close(done)
    } catch {
      done()
    }
    setTimeout(done, 2000)
  })
}

async function quitGracefully() {
  if (isQuitting) return
  isQuitting = true
  logMessage('[electron] quitting gracefully...')
  await stopServer()
  app.quit()
}

function getAppUrl() {
  return `http://localhost:${serverPort}`
}

function createWindow() {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore()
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
    show: false,
    autoHideMenuBar: !isDev,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      devTools: isDev,
    },
  })

  logMessage('[electron] window created')

  mainWindow.once('ready-to-show', () => {
    logMessage('[electron] ready-to-show')
    mainWindow.show()
    mainWindow.focus()
  })

  // Fallback: force show if the renderer is slow to report ready-to-show.
  setTimeout(() => {
    if (mainWindow && !mainWindow.isDestroyed() && !mainWindow.isVisible()) {
      logMessage('[electron] force-show timeout')
      mainWindow.show()
      mainWindow.focus()
    }
  }, 1500)

  mainWindow
    .loadURL(getAppUrl())
    .then(() => {
      logMessage('[electron] loadURL success', getAppUrl())
    })
    .catch((err) => {
      logMessage('[electron] loadURL failed', err)
      dialog.showErrorBox('页面加载失败', String(err.message ?? err))
    })

  mainWindow.webContents.on(
    'did-fail-load',
    (_event, errorCode, errorDescription, validatedURL) => {
      const message = `did-fail-load: ${errorCode} ${errorDescription} ${validatedURL}`
      logMessage('[electron]', message)
      dialog.showErrorBox('页面加载失败', message)
    },
  )

  mainWindow.webContents.on('render-process-gone', (_event, details) => {
    logMessage('[electron] render-process-gone', details)
    dialog.showErrorBox('页面进程异常退出', JSON.stringify(details))
  })

  mainWindow.on('close', async (event) => {
    if (isQuitting) return
    event.preventDefault()

    const result = await dialog.showMessageBox(mainWindow, {
      type: 'question',
      buttons: ['退出', '取消'],
      defaultId: 1,
      cancelId: 1,
      title: '确认退出',
      message: '确定要退出学习助手吗？',
      detail: '退出后将停止本地服务并保存数据。',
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
    await startServer()
    createWindow()
  } catch (error) {
    logMessage('[electron] failed to start', error)
    dialog.showErrorBox(
      '启动失败',
      error instanceof Error ? error.message : String(error),
    )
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

process.on('SIGTERM', quitGracefully)
process.on('SIGINT', quitGracefully)
