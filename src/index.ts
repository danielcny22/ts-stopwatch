import * as readline from 'readline';

// State variables to track the stopwatch
let isRunning: boolean = false;
let startTimeMs: number = 0;
let elapsedMs: number = 0;

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

/**
 * Formats milliseconds into mm:ss.mmm format
 */
function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
}

/**
 * Gets the current elapsed time
 */
function getElapsedTime(): number {
  if (isRunning) {
    // If running, calculate elapsed time from start
    return elapsedMs + (Date.now() - startTimeMs);
  } else {
    // If stopped, return the stored elapsed time
    return elapsedMs;
  }
}

/**
 * Displays the current elapsed time
 */
function displayTime(): void {
  const currentElapsed = getElapsedTime();
  process.stdout.write(`\r${formatTime(currentElapsed)}`);
}

/**
 * Starts the stopwatch
 */
function start(): void {
  if (isRunning) {
    console.log('Stopwatch is already running.');
    return;
  }
  
  isRunning = true;
  startTimeMs = Date.now();
  console.log('Stopwatch started.');
}

/**
 * Stops/pauses the stopwatch
 */
function stop(): void {
  if (!isRunning) {
    console.log('Stopwatch is not running.');
    return;
  }
  
  // Update elapsed time with the time that just passed
  elapsedMs += Date.now() - startTimeMs;
  isRunning = false;
  console.log(`\nStopwatch stopped. Elapsed: ${formatTime(elapsedMs)}`);
}

/**
 * Resets the stopwatch to 0 (stops if running)
 */
function reset(): void {
  if (isRunning) {
    isRunning = false;
  }
  elapsedMs = 0;
  startTimeMs = 0;
  console.log('Stopwatch reset.');
}

/**
 * Prints the current elapsed time
 */
function time(): void {
  const currentElapsed = getElapsedTime();
  console.log(`Elapsed time: ${formatTime(currentElapsed)}`);
}

/**
 * Prints available commands
 */
function help(): void {
  console.log('\nAvailable commands:');
  console.log('  start  - Start timing');
  console.log('  stop   - Stop/pause timing');
  console.log('  reset  - Reset elapsed time to 0 (stops if running)');
  console.log('  time   - Print current elapsed time');
  console.log('  help   - Show this help message');
  console.log('  q/quit - Exit the stopwatch\n');
}

/**
 * Processes user commands
 */
function processCommand(input: string): void {
  const command = input.trim().toLowerCase();
  
  switch (command) {
    case 'start':
      start();
      break;
    case 'stop':
      stop();
      break;
    case 'reset':
      reset();
      break;
    case 'time':
      time();
      break;
    case 'help':
      help();
      break;
    case 'q':
    case 'quit':
      if (isRunning) {
        stop();
      }
      console.log('Goodbye!');
      rl.close();
      process.exit(0);
      break;
    case '':
      // Empty input, do nothing
      break;
    default:
      console.log(`Unknown command: "${command}". Type "help" for available commands.`);
  }
}

// Set up interval to update display every 100ms while running
setInterval(() => {
  if (isRunning) {
    displayTime();
  }
}, 100);

// Welcome message
console.log('Stopwatch CLI - Type "help" for commands\n');

// Main readline loop
rl.setPrompt('> ');
rl.prompt();

rl.on('line', (input: string) => {
  processCommand(input);
  if (isRunning) {
    // Clear the prompt line and redisplay time
    process.stdout.write('\n');
  }
  rl.prompt();
});

rl.on('close', () => {
  console.log('\nGoodbye!');
  process.exit(0);
});

