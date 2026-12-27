import CategoryErrors from "./error.js"
import { mysqlPool, newId, normalizeCategory } from "../../db/mysql.js"

const { CategoryError, InvalidCategoryIdError, CategoryNotFoundError, CategoryAlreadyExistsError, CategoryDatabaseError } = CategoryErrors
const ID_RE = /^[0-9a-fA-F]{24}$/

class MySQLCategoryRepository {
  constructor(pool = mysqlPool) { this.pool = pool }
  #assertValidId(id) { if (!ID_RE.test(String(id))) throw new InvalidCategoryIdError(id) }
  #handle(error, context = {}) {
    if (error instanceof CategoryError) return error
    if (error?.code === "ER_DUP_ENTRY") return new CategoryAlreadyExistsError(context.name)
    return new CategoryDatabaseError("Database operation failed", error)
  }
  async create(data) {
    try {
      const id = newId()
      await this.pool.execute("INSERT INTO categories (id,name,description,is_active,icon) VALUES (?,?,?,?,?)", [id, data.name, data.description ?? "", data.isActive ?? true, data.icon ?? null])
      const [rows] = await this.pool.execute("SELECT * FROM categories WHERE id=?", [id])
      return normalizeCategory(rows[0])
    } catch (e) { throw this.#handle(e, data) }
  }
  async findAllForMenu() { try { const [r] = await this.pool.execute("SELECT id,name,icon FROM categories WHERE is_active=1 ORDER BY name"); return r.map(normalizeCategory) } catch (e) { throw this.#handle(e) } }
  async findAll({ isActive } = {}) { try { const [r] = await this.pool.execute(isActive === undefined ? "SELECT * FROM categories ORDER BY name" : "SELECT * FROM categories WHERE is_active=? ORDER BY name", isActive === undefined ? [] : [isActive]); return r.map(normalizeCategory) } catch (e) { throw this.#handle(e) } }
  async findById(id) { this.#assertValidId(id); try { const [r] = await this.pool.execute("SELECT * FROM categories WHERE id=?", [id]); if (!r[0]) throw new CategoryNotFoundError(id); return normalizeCategory(r[0]) } catch (e) { throw this.#handle(e) } }
  async existsById(id) { this.#assertValidId(id); try { const [r] = await this.pool.execute("SELECT 1 AS found FROM categories WHERE id=? LIMIT 1", [id]); return Boolean(r[0]) } catch (e) { throw this.#handle(e) } }
  async existsByName(name, excludeId = null) { try { const params = [name.trim()]; let sql = "SELECT 1 AS found FROM categories WHERE name=?"; if (excludeId) { this.#assertValidId(excludeId); sql += " AND id<>?"; params.push(excludeId) } const [r] = await this.pool.execute(`${sql} LIMIT 1`, params); return Boolean(r[0]) } catch (e) { throw this.#handle(e) } }
  async updateById(id, data) { this.#assertValidId(id); try { const fields = Object.keys(data); const values = fields.map((k) => data[k]); const map = { name: "name", description: "description", isActive: "is_active", icon: "icon" }; const set = fields.map((k) => `${map[k]}=?`).join(","); await this.pool.execute(`UPDATE categories SET ${set} WHERE id=?`, [...values, id]); return this.findById(id) } catch (e) { throw this.#handle(e, data) } }
  async deleteById(id) { this.#assertValidId(id); try { const category = await this.findById(id); await this.pool.execute("DELETE FROM categories WHERE id=?", [id]); return { _id: category._id } } catch (e) { throw this.#handle(e) } }
}

export default MySQLCategoryRepository
