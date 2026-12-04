/* Step 1 of logging in to /admin: send the editor to GitHub to sign in.
   Needs two Vercel environment variables: OAUTH_GITHUB_CLIENT_ID and OAUTH_GITHUB_CLIENT_SECRET. */
const crypto = require("node:crypto");

module.exports = (req, res) => {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    res.status(500).send("The editor login is not set up yet: add OAUTH_GITHUB_CLIENT_ID and OAUTH_GITHUB_CLIENT_SECRET in Vercel.");
    return;
  }
  const state = crypto.randomBytes(16).toString("hex");
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const url = new URL("https://github.com/login/oauth/authorize");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", `https://${host}/api/callback`);
  url.searchParams.set("scope", "repo,user");
  url.searchParams.set("state", state);
  res.setHeader("Set-Cookie", `jm_oauth_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`);
  res.writeHead(302, { Location: url.toString() });
  res.end();
};
