/**
 * @param {*} s // s = string
 * @param {*} max
 * @returns
 */

export const truncateAtSpace = (s, max = 60) => {
  if (!s) return "";
  if (s.length <= max) return s;

  const lastSpaceBefore = Math.max(
    s.lastIndexOf(" ", max),
    s.lastIndexOf("\u00A0", max)
  );
  if (lastSpaceBefore !== -1) {
    return s.substring(0, lastSpaceBefore).trimEnd();
  }

  const firstSpaceAfter = [s.indexOf(" ", max), s.indexOf("\u00A0", max)]
    .filter((i) => i !== -1)
    .reduce((a, b) => (a === -1 ? b : Math.min(a, b)), -1);

  if (firstSpaceAfter !== -1) {
    return s.substring(0, firstSpaceAfter).trimEnd();
  }
  return s;
};
