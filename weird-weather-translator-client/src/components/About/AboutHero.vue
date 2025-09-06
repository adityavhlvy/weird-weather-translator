<script setup>
// Tidak perlu logic untuk sekarang, bisa ditambah nanti
</script>

<template>
    <div class="h-full flex justify-center items-start p-6">
        <div class="rounded-2xl p-6 shadow-lg max-w-4xl bg-accent w-full">
            <h1 class="text-3xl font-bold mb-4">About Weird Weather Translator 🌦️</h1>

            <p class="mb-4">
                Weird Weather Translator turns boring weather reports into absurdly funny,
                meme-worthy one-liners! Using advanced AI, it reads the current weather
                conditions and crafts surreal, exaggerated, and instantly shareable
                sentences that capture the essence of the weather.
            </p>

            <p class="mb-4">
                Built with modern web technologies and a Meta-LLama-3-8B Instruct AI model,
                the tool mixes creativity and humor to make even the dullest weather update
                entertaining.
            </p>

            <p class="mb-4">
                Created by Kura Ninja. Inspired by absurdist humor and the desire to make the
                internet a little sillier, one weather report at a time.
            </p>

            <h2 class="text-2xl font-semibold mt-6 mb-2">Technical Details ⚙️</h2>
            <ul class="list-disc list-inside mb-4">
                <li>Frontend: Vite + Vue 3 & DaisyUI + Tailwind CSS</li>
                <li>Backend: Node.js + Express</li>
                <li>LLM Integration: Meta-LLama-3-8B Instruct via GPT4All local API</li>
                <li>Weather Data: Open-Meteo API for real-time weather information</li>
                <li>Prompt Engineering: Chain-of-Thought (CoT) + Output Constraints for funny & meme-worthy one-liners
                </li>
            </ul>

            <p class="text-sm">
                This project demonstrates a fusion of AI, web development, and creative writing,
                making weather both informative and entertaining.
            </p>
        </div>
    </div>
</template>

<style scoped>
/* Bisa ditambah styling custom jika perlu */
</style>
