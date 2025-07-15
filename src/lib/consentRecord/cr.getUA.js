/**
 * @param {import('http').IncomingMessage | Request} req
 * @returns {string}
 */

export const getUA = (req) => {
  if (typeof req.headers.get === "function") {
    return req.headers.get("user-agent") || "";
  }
  return req.headers["user-agent"] || "";
};
