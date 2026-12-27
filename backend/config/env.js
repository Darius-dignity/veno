import dotenv from "dotenv"

dotenv.config({ quiet: true })

export default {
    port: process.env.PORT,
    db_uri: process.env.DB_URI,
    db_type: process.env.DB_TYPE || "auto",
    node_env: process.env.NODE_ENV,
    skeleton: process.env.SKELETON,
    cors: process.env.CORS_ORIGINS,
    trust_proxy: process.env.TRUST_PROXY,
    rate_limit_window: process.env.RATE_LIMIT_WINDOW_MS,
    rate_limit_public: process.env.RATE_LIMIT_PUBLIC_MAX,
    rate_limit_admin: process.env.RATE_LIMIT_ADMIN_MAX,
    uploads_dir: process.env.UPLOADS_DIR,
    dist_dir: process.env.DIST_DIR,
    admin_auth_enabled: process.env.ADMIN_AUTH_ENABLED || "false",
    admin_username: process.env.ADMIN_USERNAME,
    admin_password: process.env.ADMIN_PASSWORD,
    session_secret: process.env.SESSION_SECRET,
}
