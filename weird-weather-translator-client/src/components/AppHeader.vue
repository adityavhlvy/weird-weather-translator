<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const themes = ['pastel', 'coffee']
const selectedTheme = ref(localStorage.getItem('theme') || themes[0])

const setTheme = (theme) => {
    selectedTheme.value = theme
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
}

const toggleTheme = () => {
    setTheme(selectedTheme.value === themes[0] ? themes[1] : themes[0])
}

onMounted(() => {
    setTheme(selectedTheme.value)
})

watch(selectedTheme, (newTheme) => {
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
})
</script>

<template>
    <div class="bg-base-300">
        <div class="navbar flex items-center justify-between py-3 px-8">

            <!-- Logo -->
            <div class="flex items-center space-x-3">
                <div class="text-2xl font-bold">Weird</div>
                <div class="flex flex-col text-sm">
                    <span class="tracking-widest">Weather</span>
                    <span>Translator</span>
                </div>
            </div>

            <!-- Navigation (responsive) -->
            <nav class="hidden md:flex space-x-4">
                <RouterLink to="/" class="btn btn-ghost">Home</RouterLink>
                <RouterLink to="/about" class="btn btn-ghost">About</RouterLink>
            </nav>

            <!-- Theme Toggle -->
            <div class="flex items-center">
                <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" class="sr-only peer" :checked="selectedTheme.value === 'pastel'"
                        @change="toggleTheme" />
                    <!-- Track -->
                    <div
                        class="w-14 h-8 bg-amber-800 peer-checked:bg-pink-400 rounded-full transition-colors duration-300">
                    </div>
                    <!-- Knob -->
                    <div
                        class="absolute left-1 top-1 w-6 h-6 bg-white rounded-full flex items-center justify-center transition-all duration-300 peer-checked:translate-x-6">
                        <span v-if="selectedTheme.value === 'pastel'">🩷</span>
                        <span v-else>☕</span>
                    </div>
                </label>
            </div>
        </div>
    </div>
</template>
