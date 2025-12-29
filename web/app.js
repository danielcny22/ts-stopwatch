// Wait for the DOM to be fully loaded before running the code
document.addEventListener('DOMContentLoaded', () => {
    // Query all required elements by their exact IDs
    const timeDisplay = document.getElementById('timeDisplay');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const resetBtn = document.getElementById('resetBtn');
    // Throw an error if any required element is missing
    if (!timeDisplay) {
        throw new Error('Element with id "timeDisplay" not found');
    }
    if (!startBtn) {
        throw new Error('Element with id "startBtn" not found');
    }
    if (!stopBtn) {
        throw new Error('Element with id "stopBtn" not found');
    }
    if (!resetBtn) {
        throw new Error('Element with id "resetBtn" not found');
    }
    // Stopwatch state variables
    let isRunning = false;
    let startTimeMs = 0;
    let elapsedMs = 0;
    let timerId = null;
    /**
     * Formats milliseconds into mm:ss.mmm format
     */
    function formatTime(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        const milliseconds = ms % 1000;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(3, '0')}`;
    }
    /**
     * Updates the display with the current elapsed time
     */
    function updateDisplay() {
        if (isRunning) {
            // If running, calculate current elapsed time
            const currentElapsed = Date.now() - startTimeMs;
            timeDisplay.textContent = formatTime(currentElapsed);
        }
        else {
            // If stopped, show the stored elapsed time
            timeDisplay.textContent = formatTime(elapsedMs);
        }
    }
    /**
     * Starts the stopwatch
     */
    function start() {
        if (isRunning) {
            // Already running, do nothing
            return;
        }
        // Calculate the start time by subtracting the already elapsed time
        // This allows resuming from where we left off
        startTimeMs = Date.now() - elapsedMs;
        // Start the interval to update the display every 50ms
        timerId = window.setInterval(updateDisplay, 50);
        // Mark as running
        isRunning = true;
    }
    /**
     * Stops/pauses the stopwatch
     */
    function stop() {
        if (!isRunning) {
            // Not running, do nothing
            return;
        }
        // Calculate and store the elapsed time
        elapsedMs = Date.now() - startTimeMs;
        // Clear the interval to stop updating
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
        // Mark as not running
        isRunning = false;
        // Update display one final time to show the exact stopped time
        updateDisplay();
    }
    /**
     * Resets the stopwatch to 0
     */
    function reset() {
        // Clear the interval if it's running
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
        // Reset all state
        elapsedMs = 0;
        isRunning = false;
        // Update the display to show 00:00.000
        updateDisplay();
    }
    // Attach event listeners to the buttons
    startBtn.addEventListener('click', start);
    stopBtn.addEventListener('click', stop);
    resetBtn.addEventListener('click', reset);
    // Initialize the display
    updateDisplay();
});
