/**
 * @param {NextRequest | (import('http').IncomingMessage & { url?: string })} req
 * @returns {string}
 */

export const getSourcePath = (req) => {
  if ("nextUrl" in req && req.nextUrl) {
    return req.nextUrl.pathname + req.nextUrl.search;
  }
  return req.url || "";
};
