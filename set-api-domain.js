/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("node:path");
const fs = require("node:fs");
const os = require("node:os");

/*
  USE FOR DEVELOPMENT ENVIRONMENT ONLY !!

  This script adds/updates desired variables based on your current ipv4.
  (Which is identical to checking `ipconfig` or `ifconfig` on CLI.)
*/

const dotEnvPath = path.resolve(__dirname, ".env");
const dotEnvExamplePath = path.resolve(__dirname, ".env.example");

/* The more key:value pairs here, the more variables are searched on a file. */
const PORTS = {
  API_DOMAIN: 3000,
  FRONTEND_DOMAIN: 8080,
};

(async () => {
  const text = await getDotEnvContent();
  const lines = text.split(/\r?\n/);

  const vars = Object.keys(PORTS);
  const remainingVars = new Set(vars);

  const address = `http://${getIp()}`;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (!line.length) {
      continue;
    }

    const varList = [...remainingVars.values()];
    const regexp = new RegExp(`^(${varList.join("|")})(=)`);
    const match = line.match(regexp);

    if (!match) {
      continue;
    }

    const [, varName] = match;
    lines[i] = `${varName}=${address}:${PORTS[varName]}`;
    remainingVars.delete(varName);
  }

  if (remainingVars.size) {
    const endsWithEmptyLine = !lines.at(-1);

    if (!endsWithEmptyLine) {
      lines.push("");
    }

    lines.push("# added by `set-ip` script");

    remainingVars.forEach((varName) => {
      lines.push(`${varName}=${address}`);
      lines.push("");
    });
  }

  await fs.promises.writeFile(dotEnvPath, lines.join(os.EOL), "utf-8");
  console.log(`New address: ${address}`);
})();

function getDotEnvContent() {
  if (fs.existsSync(dotEnvPath)) {
    console.info("Used existing .env file");
    return fs.promises.readFile(dotEnvPath, "utf-8");
  }

  if (fs.existsSync(dotEnvExamplePath)) {
    console.info("Copied from .env.example");
    return fs.promises.readFile(dotEnvExamplePath, "utf-8");
  }

  console.info("Created file from scratch");
  return "";
}

function getIp() {
  const networkInterfaces = os.networkInterfaces();
  let currentInterface = {};

  for (const ifc of Object.values(networkInterfaces)) {
    const ipv4face = ifc.find((val) => val.family === "IPv4");

    if (!ipv4face) {
      continue;
    }

    // interfaces with higher netmasks are prioritized
    if (ipv4face?.netmask < currentInterface.netmask) {
      continue;
    }

    currentInterface = { ...ipv4face };
  }

  return currentInterface.address;
}
