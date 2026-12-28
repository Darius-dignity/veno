import crypto from "node:crypto"
import { Router } from "express"
import UserRepository from "./repository.js"
import { verifyPassword } from "../../utils/password.js"

const COOKIE_NAME = "veno_admin"
const MAX_AGE = 60 * 60 * 12
const RENEWAL_THRESHOLD = 60 * 60

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url")
const decode = (value) => JSON.parse(Buffer.from(value, "base64url").toString("utf8"))

const sign = (value, secret) => crypto.createHmac("sha256", secret).update(value).digest("base64url")

const createToken = (user, secret, now = Date.now) => {
  const payload = encode({ sub: String(user.id), username: user.username, role: user.role, exp: Math.floor(now() / 1000) + MAX_AGE })
  return `${payload}.${sign(payload, secret)}`
}

const readCookie = (req) => {
  const prefix = `${COOKIE_NAME}=`
  const value = req.get("cookie")?.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix))
  return value ? value.slice(prefix.length) : null
}

const verifyToken = (token, secret, now = Date.now) => {
  try {
    const [payload, signature] = String(token || "").split(".")
    if (!payload || !signature) return null
    const expected = sign(payload, secret)
    const actualBuffer = Buffer.from(signature)
    const expectedBuffer = Buffer.from(expected)
    if (actualBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(actualBuffer, expectedBuffer)) return null
    const data = decode(payload)
    if (!data || typeof data.exp !== "number" || !data.username || !data.role) return null
    return data.exp > Math.floor(now() / 1000) ? data : null
  } catch {
    return null
  }
}

const sendSessionState = (res, payload) => {
  res.status(200)
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    Pragma: "no-cache",
    Expires: "0",
    Vary: "Cookie",
    "Content-Type": "application/json; charset=utf-8",
  })
  // Use end() instead of json() so Express cannot generate an ETag and turn
  // this cookie-dependent response into a misleading 304.
  res.end(JSON.stringify(payload))
}

const createAuthModule = ({ pool, enabled, sessionSecret, isProduction, now = Date.now }) => {
  const repository = new UserRepository(pool)
  const router = Router()

  const useSecureCookie = (req) => {
    const forwardedProtocol = req.get("x-forwarded-proto")?.split(",")[0].trim()
    return isProduction && (req.secure || forwardedProtocol === "https")
  }

  const setSession = (req, res, token) => {
    res.setHeader("Set-Cookie", `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${useSecureCookie(req) ? "; Secure" : ""}`)
  }

  const clearSession = (req, res) => {
    res.setHeader("Set-Cookie", `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${useSecureCookie(req) ? "; Secure" : ""}`)
  }

  const refreshSessionIfNeeded = (req, res, session) => {
    const remaining = session.exp - Math.floor(now() / 1000)
    if (remaining <= RENEWAL_THRESHOLD) setSession(req, res, createToken(session, sessionSecret, now))
  }

  const requireAdmin = (req, res, next) => {
    if (!enabled) return next()
    try {
      const session = verifyToken(readCookie(req), sessionSecret, now)
      if (!session) return res.status(401).json({ success: false, error: "Unauthorized", code: "AUTH_REQUIRED" })
      req.user = session
      refreshSessionIfNeeded(req, res, session)
      next()
    } catch {
      return res.status(401).json({ success: false, error: "Unauthorized", code: "AUTH_REQUIRED" })
    }
  }

  router.post("/login", async (req, res, next) => {
    try {
      if (!enabled) return res.json({ authenticated: true })
      const username = String(req.body?.username || "").trim()
      const password = String(req.body?.password || "")
      const user = await repository.findByUsername(username)
      if (!user || !user.is_active || !verifyPassword(password, user.password_hash)) {
        return res.status(401).json({ success: false, error: "Invalid credentials", code: "INVALID_CREDENTIALS" })
      }
      setSession(req, res, createToken(user, sessionSecret, now))
      res.json({ authenticated: true, user: { username: user.username, role: user.role } })
    } catch (error) { next(error) }
  })

  router.post("/logout", (req, res) => { clearSession(req, res); res.status(204).send() })
  router.get("/me", (req, res) => {
    if (!enabled) return sendSessionState(res, { authenticated: true })
    try {
      const session = verifyToken(readCookie(req), sessionSecret, now)
      if (session) refreshSessionIfNeeded(req, res, session)
      return sendSessionState(res, session
        ? { authenticated: true, user: { username: session.username, role: session.role } }
        : { authenticated: false })
    } catch { return sendSessionState(res, { authenticated: false }) }
  })

  return { router, requireAdmin }
}

export { COOKIE_NAME, MAX_AGE, RENEWAL_THRESHOLD, createToken, verifyToken }
export default createAuthModule
