<template>
  <!--
    Song Detail page.
    Required features (from assignment):
      - Play / pause the song           [reuses global audio via props]
      - Change the volume               [inline volume slider]
      - Go to next / previous song      [reuses global next/prev]
      - Fullscreen the cover image with zoom in/out (and exit)
      - Button to redirect to this song's Music Video Detail page
  -->
  <div v-if="song">
    <!-- Hero header with theme-aware gradient -->
    <div
      class="relative px-6 pt-6 pb-6 flex items-end gap-6"
      :style="{
        background: `linear-gradient(180deg, ${heroColor} 0%, ${isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)'} 100%)`,
        minHeight: '340px',
      }"
    >
      <!-- Cover image: click to enter fullscreen with zoom -->
      <button
        @click="openFullscreen"
        class="group relative flex-shrink-0"
        title="Click to view fullscreen"
      >
        <img
          :src="song.image"
          :alt="song.title"
          class="w-56 h-56 object-cover shadow-2xl rounded-xl group-hover:opacity-80 transition-opacity"
        />
        <span
          class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm text-white text-xs font-bold"
        >
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"
            />
          </svg>
        </span>
      </button>

      <div class="flex flex-col gap-2 pb-2 text-white">
        <span class="text-xs font-bold uppercase">Single</span>
        <h1 class="text-7xl font-black tracking-tight leading-none">{{ song.title }}</h1>
        <div class="flex items-center gap-1 text-sm mt-3">
          <span class="font-bold">{{ song.artist }}</span>
          <span class="opacity-75">·</span>
          <span class="opacity-75">{{ song.album }}</span>
          <span class="opacity-75">·</span>
          <span class="opacity-75">{{ song.year }}</span>
          <span class="opacity-75">·</span>
          <span class="opacity-75">1 song, {{ song.duration }}</span>
        </div>
      </div>
    </div>

    <!-- Action bar: big play button, volume, prev/next, music video link -->
    <div
      class="px-6 py-6 flex flex-wrap items-center gap-4"
      :style="{ background: `linear-gradient(180deg, ${heroColor}55 0%, transparent 100%)` }"
    >
      <button
        @click="handlePlayPause"
        class="w-14 h-14 bg-[#1ed760] rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#3be477] transition-all shadow-xl"
        title="Play / pause"
      >
        <svg
          v-if="!isCurrentAndPlaying"
          viewBox="0 0 24 24"
          fill="black"
          class="w-6 h-6 ml-0.5"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="black" class="w-5 h-5">
          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
        </svg>
      </button>

      <!-- Prev / next -->
      <button
        @click="prevSong"
        :class="[
          'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
          isDark
            ? 'text-zinc-300 hover:text-white hover:bg-white/10'
            : 'text-zinc-600 hover:text-black hover:bg-black/10',
        ]"
        title="Previous song"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" class="w-5 h-5">
          <path
            d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z"
          />
        </svg>
      </button>
      <button
        @click="nextSong"
        :class="[
          'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
          isDark
            ? 'text-zinc-300 hover:text-white hover:bg-white/10'
            : 'text-zinc-600 hover:text-black hover:bg-black/10',
        ]"
        title="Next song"
      >
        <svg viewBox="0 0 16 16" fill="currentColor" class="w-5 h-5">
          <path
            d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z"
          />
        </svg>
      </button>

      <!-- Volume control -->
      <div class="flex items-center gap-2 ml-2">
        <svg
          viewBox="0 0 16 16"
          fill="currentColor"
          :class="['w-4 h-4', isDark ? 'text-zinc-300' : 'text-zinc-600']"
        >
          <path
            d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0z"
          />
        </svg>
        <input
          type="range"
          min="0"
          max="100"
          :value="volume"
          @input="onVolumeInput"
          class="w-32 accent-[#1ed760]"
          title="Volume"
        />
        <span :class="['text-xs w-8', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          {{ volume }}%
        </span>
      </div>

      <!-- Watch Music Video -->
      <router-link
        :to="`/video/${song.id}`"
        :class="[
          'ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-colors',
          isDark
            ? 'border border-zinc-400 text-white hover:border-white hover:bg-white/5'
            : 'border border-zinc-400 text-zinc-900 hover:border-black hover:bg-black/5',
        ]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
          <path d="M8 5v14l11-7z" />
        </svg>
        Watch Music Video
      </router-link>
    </div>

    <!-- Track table (single row for this song) -->
    <div class="px-6 pb-8">
      <div
        :class="[
          'grid grid-cols-[16px_1fr_1fr_60px] gap-4 px-4 py-2 border-b text-xs uppercase tracking-wider',
          isDark ? 'border-white/10 text-zinc-400' : 'border-black/10 text-zinc-500',
        ]"
      >
        <span>#</span>
        <span>Title</span>
        <span>Album</span>
        <span class="text-right">⏱</span>
      </div>

      <div
        @click="handlePlayPause"
        :class="[
          'grid grid-cols-[16px_1fr_1fr_60px] gap-4 px-4 py-2 mt-2 rounded cursor-pointer items-center group',
          isDark ? 'hover:bg-white/10' : 'hover:bg-black/5',
        ]"
      >
        <span :class="['text-sm group-hover:hidden', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          1
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          :class="[
            'w-4 h-4 hidden group-hover:block',
            isDark ? 'text-white' : 'text-black',
          ]"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
        <div class="flex items-center gap-3 min-w-0">
          <img :src="song.image" :alt="song.title" class="w-10 h-10 object-cover rounded" />
          <div class="min-w-0">
            <div
              class="font-medium truncate"
              :class="
                isCurrent ? 'text-[#1ed760]' : isDark ? 'text-white' : 'text-zinc-900'
              "
            >
              {{ song.title }}
            </div>
            <div
              :class="[
                'text-xs truncate hover:underline',
                isDark ? 'text-zinc-400' : 'text-zinc-600',
              ]"
            >
              {{ song.artist }}
            </div>
          </div>
        </div>
        <span
          :class="[
            'text-sm truncate hover:underline',
            isDark ? 'text-zinc-400' : 'text-zinc-600',
          ]"
        >
          {{ song.album }}
        </span>
        <span
          :class="['text-sm text-right', isDark ? 'text-zinc-400' : 'text-zinc-500']"
        >
          {{ song.duration }}
        </span>
      </div>
    </div>

    <!-- Recommended -->
    <div class="px-6 pb-12">
      <h2
        :class="['text-2xl font-bold mb-1', isDark ? 'text-white' : 'text-zinc-900']"
      >
        Recommended
      </h2>
      <p :class="['text-sm mb-4', isDark ? 'text-zinc-400' : 'text-zinc-600']">
        Based on this song
      </p>
      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
      >
        <router-link
          v-for="rec in recommended"
          :key="rec.id"
          :to="`/song/${rec.id}`"
          :class="[
            'group rounded-md p-4 transition-colors cursor-pointer',
            isDark ? 'bg-zinc-900/60 hover:bg-zinc-800/80' : 'bg-zinc-50 hover:bg-zinc-100',
          ]"
        >
          <div class="relative mb-3">
            <img
              :src="rec.image"
              :alt="rec.title"
              class="w-full aspect-square object-cover rounded shadow-lg"
            />
            <button
              @click.prevent="setSong(rec)"
              class="absolute bottom-2 right-2 w-12 h-12 bg-[#1ed760] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-105 transition-all shadow-xl translate-y-2 group-hover:translate-y-0"
            >
              <svg viewBox="0 0 24 24" fill="black" class="w-5 h-5 ml-0.5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
          <h3
            :class="['font-bold text-sm truncate mb-1', isDark ? 'text-white' : 'text-zinc-900']"
          >
            {{ rec.title }}
          </h3>
          <p
            :class="['text-xs truncate', isDark ? 'text-zinc-400' : 'text-zinc-600']"
          >
            {{ rec.artist }}
          </p>
        </router-link>
      </div>
    </div>

    <!-- Fullscreen image overlay with zoom in/out controls -->
    <div
      v-if="fullscreen"
      class="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
      @click.self="closeFullscreen"
      @wheel.prevent="onWheel"
    >
      <!-- Close + zoom controls -->
      <div class="absolute top-4 right-4 flex items-center gap-2 z-10">
        <button
          @click="zoomOut"
          class="w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center"
          title="Zoom out"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
            <path d="M19 13H5v-2h14v2z" />
          </svg>
        </button>
        <span class="text-white text-sm tabular-nums w-14 text-center">
          {{ Math.round(zoom * 100) }}%
        </span>
        <button
          @click="zoomIn"
          class="w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center"
          title="Zoom in"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
        </button>
        <button
          @click="closeFullscreen"
          class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center ml-2"
          title="Exit fullscreen (Esc)"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
            <path
              d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
            />
          </svg>
        </button>
      </div>

      <img
        :src="song.image"
        :alt="song.title"
        class="max-w-full max-h-full object-contain transition-transform duration-150 select-none"
        :style="{ transform: `scale(${zoom})` }"
        draggable="false"
      />

      <p class="text-white/60 text-xs mt-4 absolute bottom-4">
        Scroll or use the +/- buttons to zoom · Press Esc or click outside to exit
      </p>
    </div>
  </div>

  <div v-else class="px-6 py-20 text-center" :class="isDark ? 'text-zinc-400' : 'text-zinc-500'">
    Song not found.
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import type { Song, Theme } from '../types'

const props = defineProps<{
  songs: Song[]
  currentSong: Song
  isPlaying: boolean
  volume: number
  togglePlay: () => void
  nextSong: () => void
  prevSong: () => void
  setSong: (song: Song) => void
  setVolume: (v: number) => void
  theme: Theme
}>()

const route = useRoute()
const isDark = computed(() => props.theme === 'dark')

// Lookup the song from the route param
const song = computed(() => props.songs.find((s) => s.id === Number(route.params.id)))

// Recommended: any other song
const recommended = computed(() =>
  props.songs.filter((s) => s.id !== song.value?.id).slice(0, 5),
)

const isCurrent = computed(() => song.value?.id === props.currentSong.id)
const isCurrentAndPlaying = computed(() => isCurrent.value && props.isPlaying)

// Pseudo-color palette per song id for the hero gradient
const heroPalette = [
  '#5038a0',
  '#0d72ea',
  '#1e3264',
  '#a56752',
  '#477d95',
  '#dc148c',
  '#503750',
  '#8d67ab',
]
const heroColor = computed(() => {
  if (!song.value) return '#333'
  return heroPalette[(song.value.id - 1) % heroPalette.length]
})

// Play/pause: if this is already the current song just toggle, otherwise switch to it
const handlePlayPause = () => {
  if (!song.value) return
  if (isCurrent.value) props.togglePlay()
  else props.setSong(song.value)
}

const onVolumeInput = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  props.setVolume(v)
}

// ---- Fullscreen + zoom ----
const fullscreen = ref(false)
const zoom = ref(1)

const openFullscreen = () => {
  fullscreen.value = true
  zoom.value = 1
}
const closeFullscreen = () => {
  fullscreen.value = false
}
const zoomIn = () => {
  zoom.value = Math.min(zoom.value + 0.25, 4)
}
const zoomOut = () => {
  zoom.value = Math.max(zoom.value - 0.25, 0.25)
}
// Mouse wheel inside the overlay zooms in/out smoothly
const onWheel = (e: WheelEvent) => {
  if (e.deltaY < 0) zoomIn()
  else zoomOut()
}
// Esc exits fullscreen
const onKey = (e: KeyboardEvent) => {
  if (!fullscreen.value) return
  if (e.key === 'Escape') closeFullscreen()
  else if (e.key === '+' || e.key === '=') zoomIn()
  else if (e.key === '-') zoomOut()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>
