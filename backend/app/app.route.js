import express from "express"
import path from "node:path"
import app from "./app.preware.js"
import createCategoryModule from "../modules/category/module.js"
import createItemModule from "../modules/item/module.js"
import Item from "../modules/item/model.js"
import ItemRepository from "../modules/item/repository.js"
import paths from "../config/paths.js"
import env from "../config/env.js"
import { isMysqlUri } from "../db/mysql.js"
import MySQLCategoryRepository from "../modules/category/mysql-repository.js"
import MySQLItemRepository from "../modules/item/mysql-repository.js"
import createAuthModule from "../modules/auth/module.js"
import { APP_NAME, APP_VERSION } from "../config/version.js"

const isProduction = process.env.NODE_ENV === "production"

// One shared instance: the category module needs it (delete item images when a
// category is deleted) and the item module needs the category service.
// Creating it here avoids a circular dependency.
const useMySQL = env.db_type.toLowerCase() === "mysql" || (env.db_type.toLowerCase() === "auto" && isMysqlUri(env.db_uri))
const adminAuthEnabled = env.admin_auth_enabled.toLowerCase() === "true" && useMySQL
if (adminAuthEnabled && (!env.session_secret || !env.admin_username || !env.admin_password)) {
  throw new Error("SESSION_SECRET, ADMIN_USERNAME and ADMIN_PASSWORD are required when ADMIN_AUTH_ENABLED=true")
}
const authModule = createAuthModule({
  pool: useMySQL ? undefined : null,
  enabled: adminAuthEnabled,
  sessionSecret: env.session_secret,
  isProduction,
})
const itemRepository = useMySQL ? new MySQLItemRepository() : new ItemRepository(Item)

const categoryModule = createCategoryModule({
  itemRepository,
  requireAdmin: authModule.requireAdmin,
  ...(useMySQL ? { categoryRepository: new MySQLCategoryRepository() } : {}),
})
const itemModule = createItemModule({
  categoryService: categoryModule.categoryService,
  itemRepository,
  requireAdmin: authModule.requireAdmin,
})

app.use("/api/auth", authModule.router)

app.get("/api/version", (req, res) => {
  res.set("Cache-Control", "no-store")
  res.json({ name: APP_NAME, version: APP_VERSION, backend: APP_VERSION })
})

// 1) API
app.use("/api/categories", categoryModule.categoryRouter)
app.use("/api/items", itemModule.itemRouter)

// 2) Uploaded pictures (dev and production).
// Uploaded SVGs are user content: the sandbox CSP stops any script inside
// one from running, even when the file is opened directly.
app.use(
  paths.UPLOADS_URL,
  express.static(paths.UPLOADS_DIR, {
    index: false,
    dotfiles: "ignore",
    maxAge: "7d",
    setHeaders: (res) => {
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox"
      )
    },
  })
)

// 3) React build (production only; in development Vite serves the frontend)
if (isProduction) {
  const indexHtml = path.join(paths.DIST_DIR, "index.html")

  // index.html must always be checked again, so a new build shows up at once
  const sendIndex = (status) => (req, res, next) => {
    res.status(status)
    res.setHeader("Cache-Control", "no-cache")
    res.sendFile(indexHtml, (error) => error && next(error))
  }

  // Real files of the build: /assets/*.js|css (hashed names, cached for a year),
  // and everything copied from frontend/public (/images/statics/..., favicon)
  app.use(
    express.static(paths.DIST_DIR, {
      index: false,
      dotfiles: "ignore",
      setHeaders: (res, filePath) => {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable")
        }
      },
    })
  )

  // 4) The pages of the app (React Router takes over in the browser)
  app.get(["/", "/dashboard", "/dashboard/{*splat}"], sendIndex(200))

  // Any other page a browser asks for: status 404, but with the React app,
  // so the visitor sees the app's own "not found" page instead of raw JSON.
  // /api and /uploads keep their JSON 404 from notFound + errorHandler.
  app.get("/{*splat}", (req, res, next) => {
    const isApiOrUpload =
      req.path.startsWith("/api") || req.path.startsWith(paths.UPLOADS_URL)

    if (isApiOrUpload || !req.accepts("html")) return next()

    sendIndex(404)(req, res, next)
  })
}

export default app
