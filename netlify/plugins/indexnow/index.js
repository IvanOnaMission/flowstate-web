const fs = require("fs");
const path = require("path");

const KEY = "96c69a15bbcae692b32569bb19d23a72";
const HOST = "flowstate.net.nz";
const KEY_FILE = `${KEY}.txt`;

function readSitemapUrls(publishDir) {
  const file = path.join(publishDir, "sitemap.xml");
  const xml = fs.readFileSync(file, "utf8");
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => url.startsWith(`https://${HOST}/`));
}

module.exports = {
  async onSuccess({ constants, utils }) {
    const publishedKey = path.join(constants.PUBLISH_DIR, KEY_FILE);
    if (!fs.existsSync(publishedKey)) {
      utils.build.failBuild(`IndexNow key file is missing from the publish directory: ${KEY_FILE}`);
      return;
    }
    const served = fs.readFileSync(publishedKey, "utf8").trim();
    if (served !== KEY) {
      utils.build.failBuild("IndexNow key file does not match the key this plugin submits.");
      return;
    }

    const urls = readSitemapUrls(constants.PUBLISH_DIR);
    if (urls.length === 0) {
      utils.build.failBuild("IndexNow found no sitemap URLs to submit.");
      return;
    }

    if (process.env.CONTEXT !== "production") {
      console.log(`IndexNow skipped (${process.env.CONTEXT || "no context"}). Would submit ${urls.length} URLs after a production deploy.`);
      return;
    }

    const response = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: KEY,
        keyLocation: `https://${HOST}/${KEY_FILE}`,
        urlList: urls,
      }),
    });

    if (response.status !== 200 && response.status !== 202) {
      const detail = await response.text();
      utils.build.failBuild(`IndexNow rejected the submission (${response.status}). ${detail.slice(0, 500)}`);
      return;
    }

    console.log(`IndexNow accepted ${urls.length} URLs (${response.status}).`);
  },
};
