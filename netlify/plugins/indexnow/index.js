const { execFile } = require("node:child_process");
const path = require("node:path");

function runSubmit() {
  return new Promise((resolve, reject) => {
    execFile(process.execPath, [path.join(process.cwd(), "scripts/submit-indexnow.mjs")], (error, stdout, stderr) => {
      if (stdout) console.log(stdout.trim());
      if (stderr) console.error(stderr.trim());
      if (error) reject(error);
      else resolve();
    });
  });
}

module.exports = {
  async onSuccess({ utils }) {
    if (process.env.CONTEXT !== "production") {
      console.log(`IndexNow skipped (${process.env.CONTEXT || "no context"}). The existing submit script runs only after a production deploy.`);
      return;
    }
    try {
      await runSubmit();
    } catch (error) {
      utils.build.failBuild(error instanceof Error ? error.message : String(error));
    }
  },
};
