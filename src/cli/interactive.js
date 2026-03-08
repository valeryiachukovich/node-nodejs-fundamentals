import readline from 'readline';

const interactive = () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> ',
  });

  let exiting = false;

  const exitGracefully = () => {
    if (exiting) return;
    exiting = true;
    console.log('Goodbye!');
    rl.close();
    process.exit(0);
  };

  rl.on('line', (input) => {
    const command = input.trim();

    switch (command) {
      case 'uptime': {
        const seconds = process.uptime();
        console.log(`Uptime: ${seconds.toFixed(2)}s`);
        break;
      }
      case 'cwd': {
        console.log(process.cwd());
        break;
      }
      case 'date': {
        console.log(new Date().toISOString());
        break;
      }
      case 'exit': {
        exitGracefully();
        return;
      }
      case '': {
        break;
      }
      default: {
        console.log('Unknown command');
      }
    }

    if (!exiting) {
      rl.prompt();
    }
  });

  rl.on('SIGINT', () => {
    exitGracefully();
  });

  rl.on('close', () => {
    exitGracefully();
  });

  rl.prompt();
};

interactive();
