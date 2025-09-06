# Weird Weather Translator 🌦️😂

Weird Weather Translator turns boring weather reports into absurdly funny, meme-worthy one-liners! Using AI, it reads real-time weather data and crafts surreal, exaggerated, and instantly shareable sentences that capture the essence of the weather.

---

## Screenshots

**Theme Switcher on Home Page:**  
![Theme Light](./screenshoot/theme-light.png)  
![Theme Dark](./screenshoot/theme-dark.png)  

**Weather Translation Comparison (Osaka, same time):**  
![Osaka Result 1](./screenshoot/osaka-result1.png)  
![Osaka Result 2](./screenshoot/osaka-result2.png)  

---

## Features

- Converts real-time weather into absurd, humorous one-liners  
- Randomized styles: Shakespeare, dramatic trailer, celebrity, news anchor, or over-the-top poet  
- Surreal and exaggerated imagery for rain, sun, wind, or storm  
- Short, punchy, viral-tweet-ready sentences  
- Built with Vite + Vue 3 + Daisy UI + Tailwind CSS frontend and GPT4All / Meta-LLama-3-8B Instruct AI backend  

---

## Tech Stack

- **Frontend:** Vite + Vue 3 + Daisy UI + Tailwind CSS  
- **Backend:** Node.js + Express  
- **LLM:** Meta-LLama-3-8B Instruct via GPT4All local API  
- **Weather Data:** Open-Meteo API  
- **Prompt Engineering:** Chain-of-Thought + Output Constraints for absurdly funny one-liners  

---

## Installation

1. Clone this repository:

```bash
git clone https://github.com/username/weird-weather-translator.git
cd weird-weather-translator
````

2.  Setup Server:

```bash
cd ../weird-weather-translator-server
npm install
```

3. Make sure GPT4All local server is running with Meta-LLama-3-8B Instruct model:

```bash
gpt4all --model "C:\KuraNinjaWeb\model\Meta-Llama-3-8B-Instruct.Q4_0.gguf" --api
```

4. Start Node.js server:

```bash
npm run dev
```

5. Setup Client

```bash
cd ../weird-weather-translator-client
npm install
npm run dev
```

---

## Usage

Open your browser and navigate to:

```
http://localhost:5173/
```

Search for a city, and get a surreal, funny, one-line weather description!

Example via cURL:

```bash
curl "http://127.0.0.1:3000/api/weather?city=Osaka"
```

Expected output:

```json
{
  "city": "Osaka",
  "country": "Japan",
  "temperature": 22.0,
  "windspeed": 5.0,
  "winddirection": 135,
  "humidity": 70,
  "precipitation": 0,
  "precipitationProb": 20,
  "code": 80,
  "condition": "Slight rain showers",
  "funny": "☔ Raindrops perform a synchronized ballet on the neon-lit rooftops of Osaka!"
}
```

---
