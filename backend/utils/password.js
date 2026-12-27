import crypto from "node:crypto"

const KEY_LENGTH = 64

export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString("hex")
  const hash = crypto.scryptSync(password, salt, KEY_LENGTH).toString("hex")
  return `scrypt$${salt}$${hash}`
}

export const verifyPassword = (password, stored) => {
  const [algorithm, salt, expected] = String(stored || "").split("$")
  if (algorithm !== "scrypt" || !salt || !expected) return false

  const actual = crypto.scryptSync(password, salt, KEY_LENGTH).toString("hex")
  const actualBuffer = Buffer.from(actual, "hex")
  const expectedBuffer = Buffer.from(expected, "hex")
  return actualBuffer.length === expectedBuffer.length && crypto.timingSafeEqual(actualBuffer, expectedBuffer)
}
