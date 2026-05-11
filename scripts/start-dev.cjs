const { spawn } = require('node:child_process');

const isWindows = process.platform === 'win32';
const npmCommand = isWindows ? 'npm.cmd' : 'npm';

const processes = [
  {
    name: 'api',
    color: '\x1b[36m',
    args: ['run', 'dev', '--prefix', 'backend']
  },
  {
    name: 'web',
    color: '\x1b[35m',
    args: ['run', 'start', '--prefix', 'frontend']
  }
];

const reset = '\x1b[0m';
const children = processes.map((item) => {
  const child = spawn(npmCommand, item.args, {
    cwd: process.cwd(),
    shell: isWindows,
    stdio: ['inherit', 'pipe', 'pipe']
  });

  const prefix = `${item.color}[${item.name}]${reset}`;

  child.stdout.on('data', (data) => {
    process.stdout.write(`${prefix} ${data}`);
  });

  child.stderr.on('data', (data) => {
    process.stderr.write(`${prefix} ${data}`);
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`${prefix} exited with code ${code}`);
      shutdown();
    }
  });

  return child;
});

function shutdown() {
  for (const child of children) {
    if (!child.killed) {
      child.kill();
    }
  }
}

process.on('SIGINT', () => {
  shutdown();
  process.exit(0);
});

process.on('SIGTERM', () => {
  shutdown();
  process.exit(0);
});
