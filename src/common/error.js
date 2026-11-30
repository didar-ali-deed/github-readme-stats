// @ts-check

/**
 * Error type used by GitHub data fetchers.
 */
class CustomError extends Error {
  /**
   * Custom error constructor.
   *
   * @param {string} message Error message.
   * @param {string} type Error type.
   */
  constructor(message, type) {
    super(message);
    this.type = type;
  }

  static MAX_RETRY = "MAX_RETRY";
  static NO_TOKENS = "NO_TOKENS";
  static USER_NOT_FOUND = "USER_NOT_FOUND";
  static GRAPHQL_ERROR = "GRAPHQL_ERROR";
  static GITHUB_REST_API_ERROR = "GITHUB_REST_API_ERROR";
}

/**
 * Missing query parameter class.
 */
class MissingParamError extends Error {
  /**
   * Missing query parameter error constructor.
   *
   * @param {string[]} missedParams Missing required values.
   */
  constructor(missedParams) {
    const msg = `Missing required values: ${missedParams.join(", ")}`;
    super(msg);
    this.missedParams = missedParams;
  }
}

export {
  CustomError,
  MissingParamError,
};
