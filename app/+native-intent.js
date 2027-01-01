export function redirectSystemPath({ path }) {

  if (path.includes("oauthredirect")) {
    return null
  } else {
    return path;
  }

}
