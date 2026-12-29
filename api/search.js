module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=300");
  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.BRAVE_SEARCH_API_KEY;
  if (!key) {
    return res.status(503).json({
      error: "Live search is not configured yet.",
      code: "SEARCH_KEY_REQUIRED"
    });
  }

  const q = String(req.query.q || "").trim().slice(0, 300);
  const type = String(req.query.type || "web").toLowerCase();
  if (!q) return res.status(400).json({ error: "A search query is required." });
  if (!["web", "news", "images"].includes(type)) {
    return res.status(400).json({ error: "Unsupported search type." });
  }

  const endpoint = type === "news"
    ? "https://api.search.brave.com/res/v1/news/search"
    : type === "images"
      ? "https://api.search.brave.com/res/v1/images/search"
      : "https://api.search.brave.com/res/v1/web/search";

  try {
    const url = new URL(endpoint);
    url.searchParams.set("q", q);
    url.searchParams.set("count", "10");
    url.searchParams.set("country", "NG");
    url.searchParams.set("search_lang", "en");

    const response = await fetch(url, {
      headers: {
        "Accept": "application/json",
        "X-Subscription-Token": key
      }
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("Brave Search error:", response.status, detail.slice(0, 500));
      return res.status(502).json({ error: "The search provider could not complete this search." });
    }

    const data = await response.json();
    let results = [];
    if (type === "web") {
      results = (data.web?.results || []).map(item => ({
        title: item.title || "",
        url: item.url || "",
        description: item.description || "",
        age: item.age || "",
        source: item.profile?.long_name || item.profile?.name || new URL(item.url).hostname
      }));
    } else if (type === "news") {
      results = (data.results || []).map(item => ({
        title: item.title || "",
        url: item.url || "",
        description: item.description || "",
        age: item.age || item.page_age || "",
        source: item.meta_url?.hostname || item.source || ""
      }));
    } else {
      results = (data.results || []).map(item => ({
        title: item.title || "",
        url: item.url || "",
        description: item.description || "",
        image: item.thumbnail?.src || item.properties?.url || "",
        source: item.source || ""
      }));
    }

    return res.status(200).json({ query: q, type, results });
  } catch (error) {
    console.error("Search route failed:", error);
    return res.status(500).json({ error: "Something went wrong while searching." });
  }
};
