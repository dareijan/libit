const { execSync } = require("child_process");

const now = new Date();
const month = now.toLocaleString("en-US", { month: "long" });
const day = now.getDate();
const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

const message = `Ajo ${month} ${day} ${time}`;
execSync("npm run deploy")
execSync("git add -A", { stdio: "inherit" });
execSync(`git commit -m "${message}"`, { stdio: "inherit" });
execSync("git push", { stdio: "inherit" });