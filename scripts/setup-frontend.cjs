"use strict"

const fs = require("node:fs")
const path = require("node:path")
const { execFileSync } = require("node:child_process")

// cPanel runs the root npm install through a nodevenv symlink. Relative
// --prefix values are then resolved inside nodevenv, where the frontend
// source directory does not exist. INIT_CWD points to the real project root.
const projectRoot = path.resolve(process.env.INIT_CWD || process.cwd())
const frontendDir = path.join(projectRoot, "frontend")
const frontendPackage = path.join(frontendDir, "package.json")

if (!fs.existsSync(frontendPackage)) {
  throw new Error(`Frontend package.json was not found at ${frontendPackage}`)
}

const npmCommand = process.env.npm_execpath
  ? process.execPath
  : process.platform === "win32"
    ? "npm.cmd"
    : "npm"
const npmArgs = process.env.npm_execpath ? [process.env.npm_execpath] : []

const runNpm = (args) =>
  execFileSync(npmCommand, [...npmArgs, ...args], {
    cwd: projectRoot,
    stdio: "inherit",
    shell: !process.env.npm_execpath && process.platform === "win32",
  })

runNpm(["install", "--prefix", frontendDir, "--include=dev"])

runNpm(["run", "build", "--prefix", frontendDir])
