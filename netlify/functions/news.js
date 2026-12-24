// Keeps the New York Times API key on the server: the browser asks this function for a section.

// The same values as the options in src/components/NewsFilter.jsx
const sections = new Set([
  'home', 'arts', 'automobiles', 'books/review', 'fashion', 'food', 'health', 'insider',
  'magazine', 'movies', 'nyregion', 'obituaries', 'opinion', 'politics', 'realestate',
  'science', 'sports', 'sundayreview', 'technology', 'theater', 't-magazine', 'travel',
  'upshot', 'us', 'world'
])

const fail = (status, message) =>
  Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } })

export default async (request) => {
  const section = new URL(request.url).searchParams.get('section')
  if (!sections.has(section)) return fail(400, 'Unknown section')

  const apiKey = process.env.NYT_API_KEY
  if (!apiKey) return fail(500, 'News is not configured')

  try {
    const upstream = await fetch(`https://api.nytimes.com/svc/topstories/v2/${section}.json?api-key=${encodeURIComponent(apiKey)}`)
    if (!upstream.ok) return fail(502, 'News is unavailable')

    return Response.json(await upstream.json(), {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        // Two hours: roughly 300 requests a day if every section is read, and a key gets 500.
        // Cache misses and failed requests add to that
        'Netlify-CDN-Cache-Control': 'public, durable, max-age=7200',
        'Netlify-Vary': 'query=section'
      }
    })
  } catch {
    // The thrown error can carry the request URL, and the URL carries the key
    return fail(502, 'News is unavailable')
  }
}

// GET only, because other requests skip the cache. The limit is 30 a minute for each IP address
// and domain. It slows one visitor down, but it doesn't cap the total for a day.
export const config = {
  path: '/api/news',
  method: 'GET',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] }
}
