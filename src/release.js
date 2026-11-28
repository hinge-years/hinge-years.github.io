// The release stamp (prompt 15). npm run build writes it into the built copy of this file, and stamps the page's
// addresses and every import between modules the same way, so a browser takes a release whole. Run from source, it is empty.
export const RELEASE = "02b6df1";

// a fetched file's address with the stamp
export const at = (path) => (RELEASE ? `${path}?v=${RELEASE}` : path);
