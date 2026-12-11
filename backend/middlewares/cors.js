import cors from "cors"
import security from "../config/security.js"

class CorsOriginError extends Error {
  constructor(origin) {
    super(`Origin ${origin} is not allowed`)
    this.name = "CorsOriginError"
    this.statusCode = 403
    this.code = "CORS_ORIGIN_NOT_ALLOWED"
    this.details = { origin }
  }
}

const allowedOrigins = new Set(security.corsOrigins)

// In production the React app is served by this same server, so its requests
// come from our own origin (same host). Browsers still send an Origin header
// on POST/PATCH/DELETE, so the own origin must always be accepted, whatever
// CORS_ORIGINS contains. Otherwise the app would block itself (the old 403).
const isSameOrigin = (req, origin) => {
  try {
    return new URL(origin).host === req.get("host")
  } catch {
    return false // "null" or a malformed Origin
  }
}

const baseOptions = {
  methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  // Lets the React app read these response headers (for example on a 429)
  exposedHeaders: ["Retry-After", "RateLimit", "RateLimit-Policy"],
  credentials: true,
  maxAge: 600, // the browser may cache the preflight answer for 10 minutes
}

// Mounted on /api only (see app.preware.js): static files and pages never go
// through CORS, so the JS/CSS of the build can never get a 403 from here
const corsMiddleware = cors((req, callback) => {
  const origin = req.get("origin")

  // No Origin header = not a browser (Postman, curl, server to server).
  // CORS is a browser rule, so these requests are allowed.
  if (!origin || isSameOrigin(req, origin) || allowedOrigins.has(origin)) {
    return callback(null, { ...baseOptions, origin: true })
  }

  // An error (not just "false") so the request is stopped with a JSON 403
  // instead of being processed without CORS headers
  callback(new CorsOriginError(origin))
})

export default corsMiddleware
