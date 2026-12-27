import ItemErrors from "./error.js"
import { mysqlPool, newId, normalizeItem } from "../../db/mysql.js"

const { ItemError, InvalidItemIdError, ItemNotFoundError, ItemAlreadyExistsError, ItemDatabaseError } = ItemErrors
const ID_RE = /^[0-9a-fA-F]{24}$/

class MySQLItemRepository {
  constructor(pool = mysqlPool) { this.pool = pool }
  #assertValidId(id, field = "id") { if (!ID_RE.test(String(id))) throw new InvalidItemIdError(id, field) }
  #handle(error, context = {}) { if (error instanceof ItemError) return error; if (error?.code === "ER_DUP_ENTRY") return new ItemAlreadyExistsError(context.name, context.category); return new ItemDatabaseError("Database operation failed", error) }
  async create(data) { try { const id = newId(); await this.pool.execute("INSERT INTO items (id,name,description,price,image,is_available,category_id) VALUES (?,?,?,?,?,?,?)", [id,data.name,data.description ?? "",data.price,data.image ?? null,data.isAvailable ?? true,data.category]); return this.findById(id) } catch (e) { throw this.#handle(e, data) } }
  async findAvailableByCategory(categoryId) { this.#assertValidId(categoryId,"category"); try { const [r] = await this.pool.execute("SELECT * FROM items WHERE category_id=? AND is_available=1 ORDER BY name",[categoryId]); return r.map(normalizeItem) } catch(e){throw this.#handle(e)} }
  async findAll({ category, isAvailable } = {}) { try { const where=[]; const params=[]; if(category!==undefined){this.#assertValidId(category,"category");where.push("category_id=?");params.push(category)} if(typeof isAvailable === "boolean"){where.push("is_available=?");params.push(isAvailable)} const [r]=await this.pool.execute(`SELECT * FROM items${where.length?` WHERE ${where.join(" AND ")}`:""} ORDER BY category_id,name`,params); return r.map(normalizeItem) } catch(e){throw this.#handle(e)} }
  async findById(id) { this.#assertValidId(id); try { const [r]=await this.pool.execute("SELECT * FROM items WHERE id=?",[id]); if(!r[0])throw new ItemNotFoundError(id); return normalizeItem(r[0]) } catch(e){throw this.#handle(e)} }
  async existsById(id) { this.#assertValidId(id); try { const [r]=await this.pool.execute("SELECT 1 AS found FROM items WHERE id=? LIMIT 1",[id]); return Boolean(r[0]) } catch(e){throw this.#handle(e)} }
  async existsByNameInCategory(name, categoryId, excludeId = null) { this.#assertValidId(categoryId,"category"); try { const p=[categoryId,name.trim()]; let sql="SELECT 1 AS found FROM items WHERE category_id=? AND name=?"; if(excludeId){this.#assertValidId(excludeId);sql+=" AND id<>?";p.push(excludeId)} const [r]=await this.pool.execute(`${sql} LIMIT 1`,p); return Boolean(r[0]) } catch(e){throw this.#handle(e)} }
  async findImagesByCategoryId(categoryId) { this.#assertValidId(categoryId,"category"); try { const [r]=await this.pool.execute("SELECT image FROM items WHERE category_id=? AND image IS NOT NULL",[categoryId]); return r.map(x=>x.image) } catch(e){throw this.#handle(e)} }
  async updateById(id,data) { this.#assertValidId(id); try { const map={name:"name",description:"description",price:"price",image:"image",isAvailable:"is_available",category:"category_id"}; const fields=Object.keys(data); const set=fields.map(k=>`${map[k]}=?`).join(","); await this.pool.execute(`UPDATE items SET ${set} WHERE id=?`,[...fields.map(k=>data[k]),id]); return this.findById(id) } catch(e){throw this.#handle(e,data)} }
  async deleteById(id) { this.#assertValidId(id); try { const item=await this.findById(id); await this.pool.execute("DELETE FROM items WHERE id=?",[id]); return {_id:item._id,image:item.image} } catch(e){throw this.#handle(e)} }
}

export default MySQLItemRepository
