// Scope this workaround to the local Next production build on Windows.
// Next's file tracer schedules thousands of fs.promises.readFile calls in
// parallel and exceeds the Windows file descriptor limit (EMFILE).
// From a fresh PowerShell session in the project root:
//   $env:NODE_OPTIONS = "--require=$($PWD.Path.Replace('\','/'))/scripts/ad-hoc/framework5-build-limit.cjs"
//   $env:OMNIROUTE_USE_TURBOPACK = '1'
//   $env:RAYON_NUM_THREADS = '5'
//   npm run build
const fs = require("node:fs/promises");
const limit = require("p-limit")(64);
const readFile = fs.readFile;
fs.readFile = (...args) => limit(readFile, ...args);
