import { mysqlPool } from "../../db/mysql.js"

class UserRepository {
  constructor(pool = mysqlPool) { this.pool = pool }

  async findByUsername(username) {
    const [rows] = await this.pool.execute(
      "SELECT id,username,password_hash,role,is_active FROM users WHERE username=? LIMIT 1",
      [username]
    )
    return rows[0] || null
  }
}

export default UserRepository
