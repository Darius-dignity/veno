import path from "node:path"
import { fileURLToPath } from "node:url"
import env from "./env.js"

// fileURLToPath instead of import.meta.dirname: it also works in Jest
// (import.meta.dirname is undefined there) and on older Node versions
const currentDir = path.dirname(fileURLToPath(import.meta.url))

// backend/config -> project root (Veno/), independent of process.cwd()
const PROJECT_ROOT = path.resolve(currentDir, "../..")

// The React build (npm run build inside frontend/). DIST_DIR in .env can move it
// (the tests use it to point at a small fake build)
const DIST_DIR = env.dist_dir
  ? path.resolve(PROJECT_ROOT, env.dist_dir)
  : path.join(PROJECT_ROOT, "frontend", "dist")

// Pictures uploaded at runtime (category icons, item images).
// Outside of frontend/ on purpose: dist/ is a copy made at build time,
// so files uploaded after the build would never reach it.
// UPLOADS_DIR in .env can move it (for example to a Docker volume).
const UPLOADS_DIR = env.uploads_dir
  ? path.resolve(PROJECT_ROOT, env.uploads_dir)
  : path.join(PROJECT_ROOT, "uploads")

// Public URL prefix of the uploaded pictures: /uploads/category/<file>
const UPLOADS_URL = "/uploads"

export default {
  PROJECT_ROOT,
  DIST_DIR,
  UPLOADS_DIR,
  UPLOADS_URL,
}
