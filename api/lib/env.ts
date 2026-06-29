import "dotenv/config";

const isProduction = process.env.NODE_ENV === "production";
const localMode = process.env.LOCAL_MODE !== "false";

function required(name: string): string {
  const value = process.env[name];
  if (!value && isProduction) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

function optionalInLocal(name: string): string {
  const value = process.env[name];
  if (!value && isProduction && !localMode) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? "";
}

export const env = {
  appId: optionalInLocal("APP_ID"),
  appSecret: optionalInLocal("APP_SECRET"),
  isProduction,
  localMode,
  databaseUrl: required("DATABASE_URL"),
  kimiAuthUrl: optionalInLocal("KIMI_AUTH_URL"),
  kimiOpenUrl: optionalInLocal("KIMI_OPEN_URL"),
  ownerUnionId: process.env.OWNER_UNION_ID ?? "",
};
