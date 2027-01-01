// Secure server-side proxy: the HeiGIT API key never reaches the tourist's phone.
exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  const key = process.env.HEIGIT_API_KEY;
  if (!key) return { statusCode: 503, headers, body: JSON.stringify({ error: "HeiGIT key is not configured in Netlify Functions" }) };
  try {
    const body = JSON.parse(event.body || "{}");
    const coordinates = body.coordinates;
    const allowedLanguages = new Set(["ar", "en", "fr", "es", "nl", "it"]);
    const language = allowedLanguages.has(body.language) ? body.language : "en";
    if (!Array.isArray(coordinates) || coordinates.length < 2 || coordinates.length > 50 || coordinates.some(c => !Array.isArray(c) || c.length !== 2 || !c.every(Number.isFinite) || Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90)) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid bicycle route points (2–50 required)" }) };
    }
    const response = await fetch("https://api.heigit.org/openrouteservice/v2/directions/cycling-regular/geojson", {
      method: "POST",
      headers: { "Authorization": key, "Content-Type": "application/json", "Accept": "application/geo+json" },
      body: JSON.stringify({ coordinates, instructions: true, instructions_format: "text", language, units: "m", preference: "recommended", geometry_simplify: false })
    });
    const text = await response.text();
    if (!response.ok) return { statusCode: response.status, headers, body: JSON.stringify({ error: `HeiGIT returned HTTP ${response.status}`, detail: text.slice(0, 1200) }) };
    return { statusCode: 200, headers, body: text };
  } catch (error) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: "Could not calculate bicycle directions", detail: String(error.message || error) }) };
  }
};
