const path = require('node:path');
const { spawnSync } = require('node:child_process');

const hasPostgresUrl = /^postgres(?:ql)?:\/\//.test(process.env.DATABASE_URL || '');
const command = hasPostgresUrl
  ? [path.join(__dirname, 'build-vercel.cjs')]
  : [path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next'), 'build'];

const result = spawnSync(process.execPath, command, {
  cwd: process.cwd(),
  env: process.env,
  stdio: 'inherit',
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
