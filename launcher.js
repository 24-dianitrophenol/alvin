#!/usr/bin/env node

import { exec } from 'child_process';

const targetURL = 'http://localhost:5173';

console.clear();

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function openBrowser(url) {
  const start =
    process.platform === 'darwin'
      ? 'open'
      : process.platform === 'win32'
      ? 'start'
      : 'xdg-open';

  exec(`${start} ${url}`, (error) => {
    if (error) {
      console.error(`\x1b[31mError opening browser: ${error.message}\x1b[0m`);
    } else {
      console.log(`\x1b[32m✓ Browser opened successfully!\x1b[0m`);
    }
  });
}

async function main() {
  console.log('\x1b[32m╔══════════════════════════════════════════════════╗\x1b[0m');
  console.log('\x1b[32m║  Celebrating Alvin — Class of 2026 Launcher      ║\x1b[0m');
  console.log('\x1b[32m╚══════════════════════════════════════════════════╝\x1b[0m\n');

  await sleep(400);
  console.log('\x1b[32m→ Software Engineer & C.E.O — Tamu Billing System\x1b[0m');
  console.log('\x1b[36m→ Systems: TamuPOS • SNOAMS • Tamu Billing System\x1b[0m');
  console.log('\x1b[33m→ Team: Joel, Farid & KyU Class of 2026\x1b[0m\n');

  await sleep(700);
  console.log(`\x1b[32m→ Opening celebration page: ${targetURL}\x1b[0m\n`);
  openBrowser(targetURL);

  await sleep(800);
  console.log('\x1b[32m══════════════════════════════════════════════════\x1b[0m');
  console.log('\x1b[1m\x1b[32m✨ Congratulations, Alvin! Class of 2026 ✨\x1b[0m');
  console.log('\x1b[32m══════════════════════════════════════════════════\x1b[0m\n');
}

main().catch(console.error);
