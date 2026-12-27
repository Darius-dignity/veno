import { describe, it, expect } from "@jest/globals"
import { hashPassword, verifyPassword } from "../../utils/password.js"
import UserRepository from "../../modules/auth/repository.js"

describe("admin authentication", () => {
  it("hashes passwords and rejects a wrong password", () => {
    const hash = hashPassword("correct horse battery staple")
    expect(hash.startsWith("scrypt$")).toBe(true)
    expect(verifyPassword("correct horse battery staple", hash)).toBe(true)
    expect(verifyPassword("wrong password", hash)).toBe(false)
  })

  it("loads a user by username through the repository", async () => {
    const pool = {
      execute: async (sql, params) => {
        expect(sql).toContain("FROM users")
        expect(params).toEqual(["admin"])
        return [[{ id: 1, username: "admin", password_hash: "hash", role: "admin", is_active: 1 }]]
      },
    }

    await expect(new UserRepository(pool).findByUsername("admin")).resolves.toMatchObject({ username: "admin" })
  })
})
