import crypto from "node:crypto"
import { Router } from "express"
import UserRepository from "./repository.js"
import { verifyPassword } from "../../utils/password.js"

const COOKIE_NAME = "veno_admin"
const MAX_AGE = 60 * 60 * 12

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url")
const decode = (value) => JSON.parse(Buffer.from(value, "base64url").toString("utf8"))

const sign = (value, secret) => crypto.createHmac("sha256", secret).update(value).digest("base64url")

const createToken = (user, secret) => {
  const payload = encode({ sub: String(user.id), username: user.username, role: user.role, exp: Math.floor(Date.now() / 1000) + MAX_AGE })
  return `${payload}.${sign(payload, secret)}`
}

const readCookie = (req) => {
  const value = req.get("cookie")?.match(new RegExp(`${COOKIE_NAME}=([^;]+)`))?.[1]
  return value ? decode(value) : null
}

const verifyToken = (token, secret) => {
  const [payload, signature] = String(token || "").split(".")
  if (!payload || !signature || sign(payload, secret) !== signature) return null
  const data = decode(payload)
  return data.exp > Math.floor(Date.now() / 1000) ? data : null
}

const createAuthModule = ({ pool, enabled, sessionSecret, isProduction }) => {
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

  const requireAdmin = (req, res, next) => {
    if (!enabled) return next()
    try {
      const session = verifyToken(readCookie(req), sessionSecret)
      if (!session) return res.status(401).json({ success: false, error: "Unauthorized", code: "AUTH_REQUIRED" })
      req.user = session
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
      setSession(req, res, createToken(user, sessionSecret))
      res.json({ authenticated: true, user: { username: user.username, role: user.role } })
    } catch (error) { next(error) }
  })

  router.post("/logout", (req, res) => { clearSession(req, res); res.status(204).send() })
  router.get("/me", (req, res) => {
    if (!enabled) return res.json({ authenticated: true })
    try {
      const session = verifyToken(readCookie(req), sessionSecret)
      return res.json(session ? { authenticated: true, user: { username: session.username, role: session.role } } : { authenticated: false })
    } catch { return res.json({ authenticated: false }) }
  })

  return { router, requireAdmin }
}

export default createAuthModule
