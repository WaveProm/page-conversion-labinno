/**
 * @param {import('http').IncomingMessage | Request} req
 * @returns {string}
 */

export const getIP = (req) => {
  let xff;

  typeof req.headers.get === "function"
    ? (xff = req.headers.get("x-forwarded-for"))
    : (xff = req.headers["x-forwarded-for"]);

  if (typeof xff === "string" && xff.length) {
    return xff.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "";
};
