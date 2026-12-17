import { rolldown, VERSION } from "rolldown"

// Builds one folder and returns the export statement of the chunk that holds shared.js, or the build error.
async function build(dir, minifyInternalExports) {
  const bundle = await rolldown({ input: `${dir}/main.js`, logLevel: "silent" })
  try {
    const { output } = await bundle.generate({ format: "esm", minifyInternalExports })
    const shared = output.find((chunk) => chunk.fileName.startsWith("shared"))
    return { exports: shared.code.match(/export \{[^}]*\}/).at(0) }
  } catch (error) {
    return { error: error.message.split("\n").find((line) => line.includes("PARSE_ERROR")), exports: error.message.match(/export \{[^}]*\}/)?.at(0) }
  } finally {
    await bundle.close()
  }
}

const bug = await build("src", false)
const minified = await build("src", true)
const renamed = await build("control", false)

console.log(`rolldown ${VERSION}`)
console.log("src, minifyInternalExports: false")
console.log("  expected: a chunk whose exports have different names")
console.log(`  actual:   ${bug.error ?? "built"}: ${bug.exports}`)
console.log(`src, minifyInternalExports: true      ${minified.error ?? "built"}: ${minified.exports}`)
console.log(`control (whole renamed to all), false ${renamed.error ?? "built"}: ${renamed.exports}`)

const reproduced = bug.error?.includes("Duplicated export 'list'") && !minified.error && !renamed.error
console.log(reproduced ? "\nReproduced." : "\nNot reproduced.")
process.exit(reproduced ? 0 : 1)
