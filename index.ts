const PORT = process.env.PORT || 3000;

function getMessage() {
  const now = new Date();
  const humanTime = now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  return `the-server is alive and kicking.\nTimestamp: ${humanTime}`;
}

Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/") {
      return new Response(getMessage());
    }
    return new Response("404 - the-server");
  },
});

console.log(`✅ the-server is alive and kicking at http://localhost:${PORT}`);
