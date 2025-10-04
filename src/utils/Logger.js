class Logger {
  constructor(context = "") {
    this.context = context ? `[${context}]` : "";
  }

  _log(level, color, msg) {
    const time = new Date().toISOString();
    console.log(`${color}${time} ${level} ${this.context}: ${msg}\x1b[0m`);
  }

  info(msg) {
    this._log("[INFO]", "\x1b[36m", msg); // Cyan
  }

  success(msg) {
    this._log("[SUCCESS]", "\x1b[32m", msg); // Green
  }

  warn(msg) {
    this._log("[WARN]", "\x1b[33m", msg); // Yellow
  }

  error(msg) {
    this._log("[ERROR]", "\x1b[31m", msg); // Red
  }

  debug(msg) {
    this._log("[DEBUG]", "\x1b[35m", msg); // Magenta
  }
}

module.exports = Logger;
