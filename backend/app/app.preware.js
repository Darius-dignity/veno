import express from "express"
import helmet from "helmet"
import helmetConfig from "../config/helmet.js"
import logger from "../middlewares/logger.js"
import corsMiddleware from "../middlewares/cors.js"
import apiGuard from "../middlewares/apiguard.js"
import security from "../config/security.js"

const app = express()

const isProduction = process.env.NODE_ENV === "production"

// Behind a reverse proxy the client IP is in the X-Forwarded-For header.
// Set TRUST_PROXY=<number of proxies> in .env, otherwise rate limiting would
// count every client under the proxy's IP address.
if (security.trustProxy > 0) {
  app.set("trust proxy", security.trustProxy)
}

// First, so every request is logged, including blocked ones
app.use(logger)

// Security headers for EVERY response: pages, JS/CSS, pictures and the API
// (hides X-Powered-By, adds CSP, nosniff, frame protection...)
app.use(helmet(helmetConfig))

// Browser access rules, only for the API (also answers the preflight OPTIONS).
// Static files are not behind CORS, so they can never be blocked by it.
app.use("/api", corsMiddleware)

// Production: the API answers only the React app's own axios calls,
// not a URL typed into the browser (see middlewares/apiguard.js)
if (isProduction) {
  app.use("/api", apiGuard)
}

app.use(express.json())
app.use(express.urlencoded({ extended: false }))

export default app
