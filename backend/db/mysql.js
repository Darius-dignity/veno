import mysql from "mysql2/promise"
import { hashPassword } from "../utils/password.js"
import colors from "colors"

const isMysqlUri = (uri = "") => /^mysql(?:2)?:\/\//i.test(uri)

const createPool = (uri) => {
  const url = new URL(uri)
  return mysql.createPool({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    waitForConnections: true,
    connectionLimit: Number(url.searchParams.get("connectionLimit") || 5),
    queueLimit: 0,
    charset: "utf8mb4",
  })
}

export const mysqlPool = isMysqlUri(process.env.DB_URI)
  ? createPool(process.env.DB_URI)
  : null

export const toBool = (value) => Boolean(Number(value))

export const normalizeCategory = (row) => ({
  _id: String(row.id),
  name: row.name,
  description: row.description,
  isActive: toBool(row.is_active),
  icon: row.icon,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

export const normalizeItem = (row) => ({
  _id: String(row.id),
  name: row.name,
  description: row.description,
  price: Number(row.price),
  image: row.image,
  isAvailable: toBool(row.is_available),
  category: String(row.category_id),
  createdAt: row.created_at,
  updatedAt: row.updated_at,
})

export async function connectToMySQL() {
  if (!mysqlPool) throw new Error("DB_URI is not a MySQL connection string")

  const connection = await mysqlPool.getConnection()
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL UNIQUE,
        description VARCHAR(300) NOT NULL DEFAULT '',
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        icon VARCHAR(255) NULL,
        created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS items (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(80) NOT NULL,
        description VARCHAR(500) NOT NULL DEFAULT '',
        price DECIMAL(12,2) NOT NULL,
        image VARCHAR(255) NULL,
        is_available BOOLEAN NOT NULL DEFAULT TRUE,
        category_id BIGINT UNSIGNED NOT NULL,
        created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        CONSTRAINT items_category_fk FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
        CONSTRAINT items_category_name_unique UNIQUE (category_id, name),
        INDEX items_category_name_idx (category_id, name)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `)
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(30) NOT NULL DEFAULT 'admin',
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `)

    if (process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD) {
      const [users] = await connection.execute(
        "SELECT id FROM users WHERE username=? LIMIT 1",
        [process.env.ADMIN_USERNAME]
      )
      if (!users[0]) {
        await connection.execute(
          "INSERT INTO users (username,password_hash,role,is_active) VALUES (?,?,?,1)",
          [process.env.ADMIN_USERNAME, hashPassword(process.env.ADMIN_PASSWORD), "admin"]
        )
      }
    }
  } finally {
    connection.release()
  }

  console.log("Successfully Connected to MySQL.".blue)
}

export { isMysqlUri }
