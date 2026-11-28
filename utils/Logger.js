
class Logger {

    static timestamp() {
        return new Date().toISOString();
    }

    // General progress messages
    static info(message) {
        console.log(`[INFO]  ${Logger.timestamp()} - ${message}`);
    }

    // Test steps, e.g. "Filling booking form"
    static step(message) {
        console.log(`[STEP]  ${Logger.timestamp()} - ${message}`);
    }

    // Something unexpected that does not fail the test
    static warn(message) {
        console.warn(`[WARN]  ${Logger.timestamp()} - ${message}`);
    }

    // Failures and errors
    static error(message) {
        console.error(`[ERROR] ${Logger.timestamp()} - ${message}`);
    }
}

export default Logger;
