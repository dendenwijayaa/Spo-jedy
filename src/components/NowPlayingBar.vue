<template>
  <div
    :class="[
      'h-[88px] flex-shrink-0 px-5 flex items-center justify-between backdrop-blur-xl border-t transition-colors',
      isDark ? 'bg-zinc-950/90 border-white/10' : 'bg-white/90 border-zinc-200',
    ]"
  >
    <!-- LEFT: cover + info -->
    <div class="flex items-center gap-3 w-[28%] min-w-0">
      <div class="relative flex-shrink-0">
        <img
          :src="currentSong.image"
          :alt="currentSong.title"
          class="w-14 h-14 rounded-lg object-cover shadow-lg"
        />
        <div v-if="isPlaying" class="absolute inset-0 rounded-lg bg-black/50 flex items-center justify-center">
          <span class="flex gap-0.5 items-end h-4">
            <span class="w-0.5 bg-[#1ed760] rounded-full eq-bar" />
            <span class="w-0.5 bg-[#1ed760] rounded-full eq-bar eq-bar-2" />
            <span class="w-0.5 bg-[#1ed760] rounded-full eq-bar eq-bar-3" />
            <span class="w-0.5 bg-[#1ed760] rounded-full eq-bar eq-bar-4" />
          </span>
        </div>
      </div>
      <div class="min-w-0 flex-1">
        <div :class="['text-sm font-semibold truncate', isDark ? 'text-white' : 'text-zinc-900']">
          {{ currentSong.title }}
        </div>
        <div :class="['text-xs truncate mt-0.5', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          {{ currentSong.artist }}
        </div>
      </div>
      <button
        :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900']"
        aria-label="Save to liked songs"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>

    <!-- CENTER: controls + progress -->
    <div class="flex flex-col items-center gap-1.5 flex-1 max-w-[600px]">
      <div class="flex items-center gap-5">

        <!-- Shuffle toggle -->
        <button
          :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', shuffleActive ? 'text-[#1ed760]' : isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
          @click="emit('toggleShuffle')"
          aria-label="Toggle shuffle"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
          </svg>
        </button>

        <!-- Prev -->
        <button
          @click="prevSong"
          :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', isDark ? 'text-zinc-300 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
          aria-label="Previous"
        >
          <svg class="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z"/>
          </svg>
        </button>

        <!-- Play/Pause -->
        <button
          @click="togglePlay"
          :class="['w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg hover:scale-105 active:scale-95', isDark ? 'bg-white text-black' : 'bg-zinc-900 text-white']"
          :aria-label="isPlaying ? 'Pause' : 'Play'"
        >
          <svg v-if="!isPlaying" class="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </button>

        <!-- Next -->
        <button
          @click="nextSong"
          :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', isDark ? 'text-zinc-300 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
          aria-label="Next"
        >
          <svg class="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z"/>
          </svg>
        </button>

        <!-- Repeat toggle -->
        <button
          :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', repeatActive ? 'text-[#1ed760]' : isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
          @click="emit('toggleRepeat')"
          aria-label="Toggle repeat"
        >
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/>
          </svg>
        </button>

      </div>

      <!-- Progress bar — custom track with green fill via inline style -->
      <div class="flex items-center gap-2 w-full">
        <span :class="['text-xs w-10 text-right tabular-nums', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          {{ formatTime(currentTime) }}
        </span>

        <!-- Custom slider wrapper -->
        <div class="flex-1 relative h-5 flex items-center group/prog">
          <!-- Track BG -->
          <div :class="['absolute inset-x-0 h-1 rounded-full pointer-events-none', isDark ? 'bg-white/20' : 'bg-zinc-300']" />
          <!-- Green fill -->
          <div
            class="absolute left-0 h-1 rounded-full bg-[#1ed760] pointer-events-none"
            :style="{ width: progress + '%' }"
          />
          <!-- Thumb dot (appears on hover) -->
          <div
            class="absolute h-3 w-3 rounded-full bg-white shadow-md pointer-events-none opacity-0 group-hover/prog:opacity-100 transition-opacity duration-150 -translate-x-1/2 top-1/2 -translate-y-1/2"
            :style="{ left: progress + '%' }"
          />
          <!-- Invisible range on top for interaction -->
          <input
            type="range" min="0" max="100" step="0.1" :value="progress"
            @input="onProgressInput"
            class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            aria-label="Seek"
          />
        </div>

        <span :class="['text-xs w-10 tabular-nums', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          {{ formatTime(duration) }}
        </span>
      </div>
    </div>

    <!-- RIGHT: queue + volume -->
    <div class="flex items-center gap-2 w-[28%] justify-end">

      <!-- Queue toggle -->
      <button
        :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', queueOpen ? 'text-[#1ed760]' : isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
        @click="queueOpen = !queueOpen"
        aria-label="Queue"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z"/>
        </svg>
      </button>

      <!-- Volume icon (mute toggle) — uses separate SVGs per state, no v-if inside single svg -->
      <button
        @click="toggleMute"
        :class="['w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200', isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/10']"
        :aria-label="volume === 0 ? 'Unmute' : 'Mute'"
      >
        <svg v-if="volume > 50" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>
        <svg v-else-if="volume > 0" class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
        </svg>
        <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
        </svg>
      </button>

      <!-- Volume slider (same custom pattern as progress) -->
      <div class="relative w-24 h-5 flex items-center group/vol">
        <div :class="['absolute inset-x-0 h-1 rounded-full pointer-events-none', isDark ? 'bg-white/20' : 'bg-zinc-300']" />
        <div
          class="absolute left-0 h-1 rounded-full bg-[#1ed760] pointer-events-none"
          :style="{ width: volume + '%' }"
        />
        <div
          class="absolute h-3 w-3 rounded-full bg-white shadow-md pointer-events-none opacity-0 group-hover/vol:opacity-100 transition-opacity duration-150 -translate-x-1/2 top-1/2 -translate-y-1/2"
          :style="{ left: volume + '%' }"
        />
        <input
          type="range" min="0" max="100" :value="volume"
          @input="onVolumeInput"
          class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          aria-label="Volume"
        />
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Song, Theme } from '../types'

const props = defineProps<{
  currentSong: Song
  isPlaying: boolean
  volume: number
  currentTime: number
  duration: number
  progress: number
  togglePlay: () => void
  nextSong: () => void
  prevSong: () => void
  formatTime: (t: number) => string
  setVolume: (v: number) => void
  setCurrentTime?: (t: number) => void
  theme: Theme
  shuffleActive: boolean
  repeatActive: boolean
}>()

const emit = defineEmits<{ toggleShuffle: []; toggleRepeat: [] }>()

const isDark = computed(() => props.theme === 'dark')
const queueOpen = ref(false)

const prevVolume = ref(70)
const toggleMute = () => {
  if (props.volume > 0) {
    prevVolume.value = props.volume
    props.setVolume(0)
  } else {
    props.setVolume(prevVolume.value)
  }
}

const onVolumeInput = (e: Event) =>
  props.setVolume(Number((e.target as HTMLInputElement).value))

const onProgressInput = (e: Event) => {
  const pct = Number((e.target as HTMLInputElement).value)
  if (props.duration && props.setCurrentTime) {
    props.setCurrentTime((pct / 100) * props.duration)
  }
}
</script>

<style scoped>
/* EQ bars */
.eq-bar { height: 40%; animation: eq1 0.8s ease-in-out infinite alternate; }
.eq-bar-2 { height: 80%; animation: eq1 0.55s ease-in-out infinite alternate; animation-delay: 0.1s; }
.eq-bar-3 { height: 60%; animation: eq1 0.7s ease-in-out infinite alternate; animation-delay: 0.2s; }
.eq-bar-4 { height: 30%; animation: eq1 0.65s ease-in-out infinite alternate; animation-delay: 0.05s; }
@keyframes eq1 { from { height: 15%; } to { height: 90%; } }
</style>
