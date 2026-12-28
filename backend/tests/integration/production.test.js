// The app in production mode: one port serves the React build, the pictures and the API.
// A tiny fake build (like Vite's output) is written to a temp folder.
import { describe, it, expect, beforeAll, afterAll } from "@jest/globals"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { startApp } from "../helpers/test-app.js"
import { buildForm, file, webp, trackUploads } from "../helpers/files.js"

let app, dist, uploads

beforeAll(async () => {
  dist = fs.mkdtempSync(path.join(os.tmpdir(), "veno-dist-"))
  fs.mkdirSync(path.join(dist, "assets"))
  fs.mkdirSync(path.join(dist, "images", "statics"), { recursive: true })
  fs.writeFileSync(
    path.join(dist, "index.html"),
    '<!doctype html><html><head><script type="module" crossorigin src="/assets/index-abc.js"></script><link rel="stylesheet" crossorigin href="/assets/index-abc.css"></head><body></body></html>'
  )
  fs.writeFileSync(path.join(dist, "assets", "index-abc.js"), "console.log('app')")
  fs.writeFileSync(path.join(dist, "assets", "index-abc.css"), "body{}")
  fs.writeFileSync(path.join(dist, "images", "statics", "logo.webp"), webp(64))

  app = await startApp({ NODE_ENV: "production", DIST_DIR: dist, CORS_ORIGINS: "" })
  uploads = trackUploads()
})

afterAll(async () => {
  uploads.cleanup()
  await app.close()
  fs.rmSync(dist, { recursive: true, force: true })
})

// What a browser sends
const page = { "sec-fetch-mode": "navigate", "sec-fetch-dest": "document", "sec-fetch-site": "none", accept: "text/html" }
const asset = (dest) => ({ "sec-fetch-mode": "cors", "sec-fetch-dest": dest, "sec-fetch-site": "same-origin", origin: app.origin })
const axiosCall = () => ({ "sec-fetch-mode": "cors", "sec-fetch-dest": "empty", "sec-fetch-site": "same-origin", "x-requested-with": "XMLHttpRequest", origin: app.origin, accept: "application/json" })

describe("pages", () => {
  it("/, /dashboard and /dashboard/... return the React app (200, not cached)", async () => {
    for (const url of ["/", "/dashboard", "/dashboard/categories", "/dashboard/items/edit/123"]) {
      const res = await app.request("GET", url, { headers: page })
      expect([url, res.status]).toEqual([url, 200])
      expect(res.headers.get("content-type")).toMatch(/text\/html/)
      expect(res.headers.get("cache-control")).toBe("no-cache")
      expect(res.headers.get("content-security-policy")).toMatch(/script-src 'self'/)
    }
  })

  it("any other page is a 404, still with the React app (its own not-found page)", async () => {
    const res = await app.request("GET", "/something", { headers: page })
    expect(res.status).toBe(404)
    expect(res.headers.get("content-type")).toMatch(/text\/html/)
  })
})

describe("build files", () => {
  it("JS and CSS load even with an Origin header (Vite adds crossorigin) - no 403", async () => {
    const js = await app.request("GET", "/assets/index-abc.js", { headers: asset("script") })
    const css = await app.request("GET", "/assets/index-abc.css", { headers: asset("style") })

    expect([js.status, css.status]).toEqual([200, 200])
    expect(js.headers.get("cache-control")).toMatch(/immutable/)
  })

  it("files from frontend/public are served from the root (/images/statics/...)", async () => {
    expect((await app.request("GET", "/images/statics/logo.webp", { headers: asset("image") })).status).toBe(200)
    expect((await app.request("GET", "/public/images/statics/logo.webp", { headers: asset("image") })).status).not.toBe(200)
  })
})

describe("API: only for the app's own axios calls", () => {
  it("returns the running backend version", async () => {
    const res = await app.request("GET", "/api/version", { headers: axiosCall() })
    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ name: "veno", backend: expect.any(String) })
    expect(res.body.version).toBe(res.body.backend)
    expect(res.headers.get("cache-control")).toBe("no-store")
  })

  it("opening an API in the address bar is 403 API_ACCESS_DENIED", async () => {
    const res = await app.request("GET", "/api/categories/menu", { headers: page })
    expect(res.status).toBe(403)
    expect(res.body.code).toBe("API_ACCESS_DENIED")
  })

  it("no app header, an <img> pointing at the API, or another website are refused", async () => {
    expect((await app.request("GET", "/api/categories/menu")).status).toBe(403)
    expect((await app.request("GET", "/api/categories/menu", { headers: { ...axiosCall(), "sec-fetch-dest": "image" } })).status).toBe(403)
    expect((await app.request("GET", "/api/categories/menu", { headers: { ...axiosCall(), "sec-fetch-site": "cross-site", origin: "https://evil.example" } })).status).toBe(403)
  })

  it("axios calls from our own origin work: read, and write with an Origin header (no CORS 403)", async () => {
    expect((await app.request("GET", "/api/categories/menu", { headers: axiosCall() })).status).toBe(200)

    const created = await app.request("POST", "/api/categories", { json: { name: "Coffee" }, headers: axiosCall() })
    expect(created.status).toBe(201)
  })

  it("an unknown API is still a JSON 404, never the HTML page", async () => {
    const res = await app.request("GET", "/api/nothing", { headers: axiosCall() })
    expect(res.status).toBe(404)
    expect(res.body.code).toBe("ROUTE_NOT_FOUND")
  })
})

describe("uploaded pictures", () => {
  it("an uploaded icon is served from /uploads/... with a sandbox CSP", async () => {
    const form = buildForm({ name: "Tea" }, { icon: file(webp(64), "i.webp", "image/webp") })
    const created = await app.request("POST", "/api/categories", { form, headers: axiosCall() })

    expect(created.status).toBe(201)
    expect(created.body.icon).toMatch(/^\/uploads\/category\//)

    const res = await app.request("GET", created.body.icon, { headers: asset("image") })
    expect(res.status).toBe(200)
    expect(res.headers.get("content-security-policy")).toMatch(/sandbox/)
  })
})
