<template>
  <header
    :class="[
      'sticky top-0 z-20 px-5 py-3 flex items-center justify-between backdrop-blur-xl border-b transition-colors',
      isDark ? 'bg-zinc-950/70 border-white/5' : 'bg-white/70 border-black/5',
    ]"
  >
    <!-- Left: back / forward -->
    <div class="flex items-center gap-1.5">
      <button
        @click="goBack"
        :class="navBtnClass"
        title="Go back"
        aria-label="Go back"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
        </svg>
      </button>
      <button
        @click="goForward"
        :class="navBtnClass"
        title="Go forward"
        aria-label="Go forward"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
        </svg>
      </button>
    </div>

    <!-- Right: user pill -->
    <router-link
      to="/profile"
      :class="[
        'flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
        isDark ? 'bg-zinc-800/80 hover:bg-zinc-700/80 border border-white/8' : 'bg-zinc-100 hover:bg-zinc-200 border border-black/5',
      ]"
    >
      <div
        v-if="!profileImage"
        class="w-7 h-7 rounded-full bg-gradient-to-br from-[#1ed760] to-[#0d6e34] flex items-center justify-center text-black font-bold text-xs"
      >
        {{ usernameInitial }}
      </div>
      <img
        v-else
        :src="profileImage"
        :alt="username"
        class="w-7 h-7 rounded-full object-cover ring-1 ring-white/10"
      />
      <span :class="['text-sm font-semibold', isDark ? 'text-white' : 'text-zinc-900']">{{ username }}</span>
    </router-link>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Theme } from '../types'

const props = defineProps<{
  username: string
  profileImage: string | null
  theme: Theme
}>()

const router = useRouter()
const isDark = computed(() => props.theme === 'dark')
const usernameInitial = computed(() => (props.username?.[0] || 'A').toUpperCase())

const goBack = () => router.back()
const goForward = () => router.forward()

const navBtnClass = computed(() => [
  'w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
  isDark.value
    ? 'bg-zinc-800/80 text-zinc-300 hover:text-white hover:bg-zinc-700 border border-white/8'
    : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200 border border-black/5',
])
</script>
