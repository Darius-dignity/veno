"use strict"

const path = require("node:path")
const { pathToFileURL } = require("node:url")

// cPanel's Node.js application runner expects a CommonJS startup file.
// Keep the working directory stable so dotenv and relative project paths
// resolve from the project root regardless of how cPanel launches the app.
process.chdir(__dirname)
process.env.NODE_ENV ||= "production"

import(pathToFileURL(path.join(__dirname, "backend", "server.js")).href)
  .catch((error) => {
    console.error("Failed to start Veno:", error)
    process.exitCode = 1
  })
