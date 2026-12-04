/* Step 2 of logging in to /admin: GitHub sends the editor back here.
   We swap the one-time code for a login token and hand it to the editor window. */
module.exports = async (req, res) => {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const origin = `https://${host}`;
  const { code, state } = req.query || {};
  const cookieState = ((req.headers.cookie || "").match(/(?:^|;\s*)jm_oauth_state=([a-f0-9]+)/) || [])[1];
  let status = "error", content = { error: "Login failed. Please close this window and try again." };

  if (code && state && cookieState && state === cookieState) {
    try {
      const r = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ client_id: process.env.OAUTH_GITHUB_CLIENT_ID, client_secret: process.env.OAUTH_GITHUB_CLIENT_SECRET, code, redirect_uri: `${origin}/api/callback` })
      });
      const data = await r.json();
      if (data.access_token) { status = "success"; content = { token: data.access_token, provider: "github" }; }
      else content = { error: data.error_description || "GitHub did not return a login token." };
    } catch (e) {
      content = { error: "Could not reach GitHub. Please try again." };
    }
  }

  const message = `authorization:github:${status}:${JSON.stringify(content)}`;
  res.setHeader("Set-Cookie", "jm_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(`<!doctype html><html><head><meta charset="utf-8"><title>Signing in…</title></head><body><p style="font-family:sans-serif">Signing in…</p><script>
(function () {
  var expected = ${JSON.stringify(origin)};
  var message = ${JSON.stringify(message).replace(/</g, "\\u003c")};
  function receive(e) {
    if (e.origin !== expected) return;
    window.opener.postMessage(message, e.origin);
    window.removeEventListener("message", receive, false);
    setTimeout(function () { window.close(); }, 500);
  }
  window.addEventListener("message", receive, false);
  if (window.opener) window.opener.postMessage("authorizing:github", expected);
})();
</script></body></html>`);
};
