const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const projectRoot = path.resolve(__dirname, '..');
const outputPath = path.join(projectRoot, 'public', 'build-info.json');
const builtAt = new Date();

const pad = value => String(value).padStart(2, '0');
const dateVersion = [
  builtAt.getFullYear(),
  pad(builtAt.getMonth() + 1),
  pad(builtAt.getDate()),
].join('.');

let commit = 'local';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: projectRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
} catch {
  // Git metadata may not exist in some CI build environments.
}

const buildInfo = {
  version: dateVersion,
  commit,
  builtAt: builtAt.toISOString(),
  label: `${dateVersion} · ${commit}`,
};

fs.writeFileSync(outputPath, `${JSON.stringify(buildInfo, null, 2)}\n`);
console.log(`Generated build info: ${buildInfo.label}`);
