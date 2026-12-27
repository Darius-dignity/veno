import express from "express"
import { once } from "node:events"
import { afterEach, describe, expect, it } from "@jest/globals"
import createAuthModule, { MAX_AGE, RENEWAL_THRESHOLD } from "../../modules/auth/module.js"
import { hashPassword } from "../../utils/password.js"

const startAuthApp = async () => {
  let nowMs = 1_800_000_000_000
  const passwordHash = hashPassword("secret")
  const pool = {
    execute: async (sql, params) => {
      expect(sql).toContain("FROM users")
      expect(params).toEqual(["admin"])
      return [[{ id: 1, username: "admin", password_hash: passwordHash, role: "admin", is_active: 1 }]]
    },
  }
  const app = express()
  app.use(express.json())
  const auth = createAuthModule({
    pool,
    enabled: true,
    sessionSecret: "test-session-secret",
    isProduction: false,
    now: () => nowMs,
  })
  app.use("/api/auth", auth.router)
  app.get("/private", auth.requireAdmin, (req, res) => res.json({ username: req.user.username }))

  const server = app.listen(0)
  await once(server, "listening")
  const base = `http://127.0.0.1:${server.address().port}`
  return {
    request: (path, options = {}) => fetch(base + path, options),
    advance: (seconds) => { nowMs += seconds * 1000 },
    close: () => new Promise((resolve) => server.close(resolve)),
  }
}

let testApp
afterEach(async () => {
  await testApp?.close()
  testApp = null
})

describe("auth session cookie", () => {
  it("reads the signed cookie and renews it near expiry", async () => {
    testApp = await startAuthApp()
    const login = await testApp.request("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "admin", password: "secret" }),
    })
    expect(login.status).toBe(200)
    const initialCookie = login.headers.get("set-cookie")?.split(";", 1)[0]
    expect(initialCookie).toMatch(/^veno_admin=.+/)

    const beforeRenewal = await testApp.request("/api/auth/me", { headers: { cookie: initialCookie } })
    expect(await beforeRenewal.json()).toEqual({ authenticated: true, user: { username: "admin", role: "admin" } })
    expect(beforeRenewal.headers.get("set-cookie")).toBeNull()

    testApp.advance(MAX_AGE - RENEWAL_THRESHOLD + 1)
    const renewed = await testApp.request("/api/auth/me", { headers: { cookie: initialCookie } })
    expect(await renewed.json()).toEqual({ authenticated: true, user: { username: "admin", role: "admin" } })
    const renewedCookie = renewed.headers.get("set-cookie")?.split(";", 1)[0]
    expect(renewedCookie).toMatch(/^veno_admin=.+/)
    expect(renewedCookie).not.toBe(initialCookie)

    const privateResponse = await testApp.request("/private", { headers: { cookie: renewedCookie } })
    expect(privateResponse.status).toBe(200)
    expect(await privateResponse.json()).toEqual({ username: "admin" })
  })

  it("treats malformed cookies as unauthenticated instead of throwing", async () => {
    testApp = await startAuthApp()
    const response = await testApp.request("/api/auth/me", { headers: { cookie: "veno_admin=broken" } })
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ authenticated: false })
  })
})
