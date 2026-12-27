import { describe, it, expect } from "@jest/globals"
import MySQLCategoryRepository from "../../modules/category/mysql-repository.js"
import MySQLItemRepository from "../../modules/item/mysql-repository.js"
import { isMysqlUri, normalizeCategory, normalizeItem } from "../../db/mysql.js"

const ID = "42"

describe("MySQL database adapter", () => {
  it("detects MySQL URLs and preserves the public row shape", () => {
    expect(isMysqlUri("mysql://user:pass@host/db")).toBe(true)
    expect(isMysqlUri("mongodb+srv://host/db")).toBe(false)
    expect(normalizeCategory({ id: ID, name: "Coffee", description: "", is_active: 1, icon: null })).toMatchObject({ _id: ID, isActive: true })
    expect(normalizeItem({ id: ID, name: "Latte", description: "", price: "4.50", image: null, is_available: 0, category_id: ID })).toMatchObject({ _id: ID, price: 4.5, isAvailable: false, category: ID })
  })

  it("uses the same repository contract for category menu queries", async () => {
    const pool = { execute: async (sql) => [sql.includes("is_active=1") ? [{ id: ID, name: "Coffee", description: "", is_active: 1, icon: null }] : []] }
    const rows = await new MySQLCategoryRepository(pool).findAllForMenu()
    expect(rows[0]).toMatchObject({ _id: ID, name: "Coffee", isActive: true })
  })

  it("uses MySQL insertId for newly created records", async () => {
    const categoryPool = {
      execute: async (sql) => sql.startsWith("INSERT")
        ? [{ insertId: 7 }]
        : [[{ id: 7, name: "Coffee", description: "", is_active: 1, icon: null }]],
    }
    const category = await new MySQLCategoryRepository(categoryPool).create({ name: "Coffee" })
    expect(category._id).toBe("7")

    const itemPool = {
      execute: async (sql) => sql.startsWith("INSERT")
        ? [{ insertId: 9 }]
        : [[{ id: 9, name: "Latte", description: "", price: "4.00", image: null, is_available: 1, category_id: 7 }]],
    }
    const item = await new MySQLItemRepository(itemPool).create({ name: "Latte", category: "7", price: 4 })
    expect(item._id).toBe("9")
    expect(item.category).toBe("7")
  })

  it("maps duplicate MySQL keys to the existing API error", async () => {
    const pool = { execute: async () => { throw Object.assign(new Error("duplicate"), { code: "ER_DUP_ENTRY" }) } }
    let error
    try { await new MySQLItemRepository(pool).create({ name: "Latte", category: ID, price: 4 }) } catch (caught) { error = caught }
    expect(error.code).toBe("ITEM_ALREADY_EXISTS")
    expect(error.statusCode).toBe(409)
  })
})
