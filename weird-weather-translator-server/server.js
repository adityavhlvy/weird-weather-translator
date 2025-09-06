import express from 'express'
import cors from 'cors'
import fetch from 'node-fetch'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

// Mapping weather codes → plain description
const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snowfall',
  73: 'Moderate snowfall',
  75: 'Heavy snowfall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm: Slight or moderate',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
}

// Helper: call GPT4All API
async function callGPT4All (weatherData) {
  try {
    const prompt = `
Weather: ${weatherData.condition}, Temp ${weatherData.temperature}°C, Wind ${weatherData.windspeed} km/h,
Wind Dir ${weatherData.winddirection}°, Humidity ${weatherData.humidity}%, Precip ${weatherData.precipitation}mm,
Chance ${weatherData.precipitationProb}%, Code ${weatherData.code}

Think quickly about the essence of this weather, then write ONE absurdly funny, meme-worthy sentence.
Do NOT include numbers or city names.
Use surreal, exaggerated imagery to show if it's rainy, sunny, windy, or stormy.
Randomize style: Shakespeare, dramatic trailer, celebrity, news anchor, or over-the-top poet.
Use random, surreal metaphors or objects (like giant rubber ducks, flying spaghetti, exploding teapots).
Optionally add 1-2 relevant emojis at the end for extra flair.
Avoid filler words, intros, or multiple sentences—only the punchline.
Make it catchy, shareable, and instantly funny as a one-line social media post.
ONLY output the final sentence.
`;

    const res = await fetch('http://localhost:4891/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'meta-llama-3-8b-instruct',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100,
        temperature: 0.7
      })
    })

    const data = await res.json()
    return data.choices?.[0]?.message?.content || '⚠️ GPT4All returned empty'
  } catch (err) {
    console.error('⚠️ GPT4All API error:', err.message)
    return `⚠️ GPT4All API ERROR: ${err.message}`
  }
}

app.get('/api/weather', async (req, res) => {
  const city = req.query.city
  if (!city) return res.status(400).json({ error: 'City is required' })

  try {
    // 1. Geocoding
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        city
      )}&count=1`
    )
    const geoData = await geoRes.json()

    if (!geoData.results || geoData.results.length === 0)
      return res.status(404).json({ error: 'City not found' })

    const { latitude, longitude, name, country } = geoData.results[0]

    // 2. Weather data
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relativehumidity_2m,precipitation,precipitation_probability,winddirection_10m`
    )
    const weatherDataJson = await weatherRes.json()

    const { temperature, windspeed, weathercode } =
      weatherDataJson.current_weather
    const nowIndex = 0
    const humidity = weatherDataJson.hourly.relativehumidity_2m[nowIndex]
    const precipitation = weatherDataJson.hourly.precipitation[nowIndex]
    const precipitationProb =
      weatherDataJson.hourly.precipitation_probability[nowIndex]
    const winddirection = weatherDataJson.hourly.winddirection_10m[nowIndex]
    const condition =
      weatherCodeMap[weathercode] || `Unknown code ${weathercode}`

    // 3. GPT4All LLM
    const funny = await callGPT4All({
      city: name,
      country,
      temperature,
      windspeed,
      winddirection,
      humidity,
      precipitation,
      precipitationProb,
      code: weathercode,
      condition
    })

    res.json({
      city: name,
      country,
      temperature,
      windspeed,
      winddirection,
      humidity,
      precipitation,
      precipitationProb,
      code: weathercode,
      condition,
      funny
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  }
})

app.listen(PORT, () =>
  console.log(`✅ Server running at http://localhost:${PORT}`)
)
