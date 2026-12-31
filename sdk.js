(function (global) {
  const ANALMAX = {
    version: "1.0.0",

    getVersion() {
      return this.version;
    },

    getPlayer() {
      return null;
    },

    getBalance() {
      return Promise.reject(
        new Error("Player account API is not connected yet.")
      );
    },

    saveScore(score) {
      if (!Number.isFinite(score) || score < 0) {
        return Promise.reject(new Error("Invalid score"));
      }

      return Promise.reject(
        new Error("Score API is not connected yet.")
      );
    }
  };

  global.ANALMAX = ANALMAX;
})(window);
