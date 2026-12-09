#!/usr/bin/env node

const readline = require('readline');
const { exec } = require('child_process');
const https = require('https');

const targetURL = 'http://localhost:5173';

console.clear();

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeCharacter(char) {
  process.stdout.write('\x1b[1m\x1b[33m');

  for (let i = 0; i < 5; i++) {
    process.stdout.write('\r' + char + ' '.repeat(i % 2));
    await sleep(100);
  }

  process.stdout.write('\x1b[0m\n');
}

function playBeep() {
  process.stdout.write('\x07');
  setTimeout(() => process.stdout.write('\x07'), 150);
  setTimeout(() => process.stdout.write('\x07'), 300);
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
  console.log('\x1b[36m╔════════════════════════════════════════╗\x1b[0m');
  console.log('\x1b[36m║   Celebration Launcher Starting...    ║\x1b[0m');
  console.log('\x1b[36m╚════════════════════════════════════════╝\x1b[0m\n');

  await sleep(500);

  console.log('\x1b[33mTyping animation:\x1b[0m');
  await typeCharacter('🎉');

  await sleep(300);

  console.log('\n\x1b[35m♪ Playing celebration sound...\x1b[0m');
  playBeep();

  await sleep(1000);

  console.log('\n\x1b[32m→ Opening celebration page...\x1b[0m');
  console.log(`\x1b[34m  URL: ${targetURL}\x1b[0m\n`);

  openBrowser(targetURL);

  await sleep(1000);

  console.log('\x1b[36m════════════════════════════════════════\x1b[0m');
  console.log('\x1b[32m✨ Congratulations, Engineer Mudashi Shaban! ✨\x1b[0m');
  console.log('\x1b[36m════════════════════════════════════════\x1b[0m\n');
}

main().catch(console.error);
