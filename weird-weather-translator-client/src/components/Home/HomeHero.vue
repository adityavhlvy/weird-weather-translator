<script setup>
import { ref } from "vue"

const city = ref("")
const result = ref(null)
const loading = ref(false)
const error = ref(null)

async function getWeather() {
    if (!city.value) return
    loading.value = true
    result.value = null
    error.value = null

    try {
        const res = await fetch(
            `http://localhost:3000/api/weather?city=${encodeURIComponent(city.value)}`
        )
        if (!res.ok) throw new Error("Gagal ambil data cuaca dari server")
        result.value = await res.json()
    } catch (err) {
        error.value = err.message
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="h-full">
        <div class="bg-base-100 rounded-2xl p-6">
            <!-- Headline -->
            <div class="flex justify-center">
                <h1 class="text-4xl font-bold text-center">Weird Weather Translator</h1>
            </div>

            <!-- Input -->
            <div class="flex justify-center mt-10">
                <div class="fieldset w-full max-w-md">
                    <legend class="fieldset-legend">
                        Translate weather into absurd humor.
                    </legend>
                    <input v-model="city" @keyup.enter="getWeather" type="text" class="input input-bordered w-full mb-3"
                        placeholder="Enter city name" />
                    <button @click="getWeather" :disabled="loading" class="btn btn-primary w-full">
                        {{ loading ? "Loading..." : "Translate" }}
                    </button>
                    <p class="label mt-2 text-sm text-gray-500">
                        Enter any city or country, and the results will be hilarious 🤡
                    </p>
                </div>
            </div>

            <!-- Status -->
            <div class="mt-6 text-center">
                <div v-if="loading" class="text-gray-600">
                    ⏳ Sedang menerjemahkan...
                </div>
                <div v-if="error" class="text-red-600">⚠️ {{ error }}</div>
            </div>

            <!-- Weather Output -->
            <div v-if="result"
                class="mt-6 max-w-md mx-auto bg-gradient-to-br from-neutral to-accent rounded-2xl shadow-lg p-6 transition-transform hover:scale-105">
                <h2 class="text-2xl font-extrabold mb-4 flex items-center gap-2">
                    🌍 {{ result.city }}, {{ result.country }}
                </h2>

                <div class="space-y-2">
                    <p><span class="font-semibold">Temperature:</span> {{ result.temperature }}°C</p>
                    <p><span class="font-semibold">Weather:</span> {{ result.condition }}</p>
                    <p>
                        <span class="font-semibold">Wind:</span> {{ result.windspeed }} km/h,
                        <span class="font-semibold">Direction:</span> {{ result.winddirection }}°
                    </p>
                    <p><span class="font-semibold">Humidity:</span> {{ result.humidity }}%</p>
                    <p>
                        <span class="font-semibold">Precipitation:</span> {{ result.precipitation }}mm
                        (<span class="font-semibold">Chance:</span> {{ result.precipitationProb }}%)
                    </p>
                </div>

                <div class="mt-6 p-4 bg-indigo-50 border-l-4 border-indigo-400 rounded-lg shadow-inner">
                    <p class="font-bold text-indigo-700 flex items-center gap-2">🌀 Wacky Translation:</p>
                    <p class="mt-2 text-indigo-900 italic">{{ result.funny }}</p>
                </div>
            </div>


        </div>
    </div>
</template>

<style scoped>
/* Tambahan opsional biar lebih smooth */
</style>
