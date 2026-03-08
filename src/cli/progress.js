const DEFAULT_DURATION = 5000;
const DEFAULT_INTERVAL = 100;
const DEFAULT_LENGTH = 30;

function parseArgs() {
  const argv = process.argv.slice(2);
  const args = {
    duration: DEFAULT_DURATION,
    interval: DEFAULT_INTERVAL,
    length: DEFAULT_LENGTH,
    color: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--duration' && i + 1 < argv.length) {
      const value = Number(argv[i + 1]);
      if (Number.isFinite(value) && value > 0) {
        args.duration = value;
      }
      i++;
    } else if (arg === '--interval' && i + 1 < argv.length) {
      const value = Number(argv[i + 1]);
      if (Number.isFinite(value) && value > 0) {
        args.interval = value;
      }
      i++;
    } else if (arg === '--length' && i + 1 < argv.length) {
      const value = Number(argv[i + 1]);
      if (Number.isInteger(value) && value > 0) {
        args.length = value;
      }
      i++;
    } else if (arg === '--color' && i + 1 < argv.length) {
      const value = argv[i + 1];
      args.color = normalizeColor(value);
      i++;
    }
  }

  return args;
}

function normalizeColor(hex) {
  if (typeof hex !== 'string') return null;
  const trimmed = hex.trim();
  const match = /^#([0-9a-fA-F]{6})$/.exec(trimmed);
  if (!match) return null;
  const value = match[1];
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return { r, g, b };
}

function buildBar(percent, length, color) {
  const clampedPercent = Math.max(0, Math.min(100, percent));
  const filledLength = Math.round((clampedPercent / 100) * length);
  const emptyLength = length - filledLength;

  const filled = '█'.repeat(filledLength);
  const empty = ' '.repeat(emptyLength);

  let coloredFilled = filled;
  if (color && filledLength > 0) {
    const { r, g, b } = color;
    const colorCode = `\x1b[38;2;${r};${g};${b}m`;
    const resetCode = '\x1b[0m';
    coloredFilled = `${colorCode}${filled}${resetCode}`;
  }

  return `[${coloredFilled}${empty}] ${clampedPercent}%`;
}

const progress = () => {
  const { duration, interval, length, color } = parseArgs();
  const start = Date.now();

  const timer = setInterval(() => {
    const now = Date.now();
    const elapsed = now - start;
    const ratio = elapsed / duration;
    const percent = Math.min(100, Math.round(ratio * 100));

    const bar = buildBar(percent, length, color);
    process.stdout.write(`\r${bar}`);

    if (elapsed >= duration) {
      clearInterval(timer);
      const finalBar = buildBar(100, length, color);
      process.stdout.write(`\r${finalBar}\n`);
      console.log('Done!');
    }
  }, interval);
};

progress();
