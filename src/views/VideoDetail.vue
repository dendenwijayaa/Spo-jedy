<template>
  <!--
    Music Video Detail page.
    Required features (from assignment):
      - Play / pause the music video
      - Change the volume
      - Go to next / previous music video
      - Fullscreen the music video
      - Button to redirect to the current Song's Detail page
    Notes:
      - Music video file is served from a CDN (commondatastorage.googleapis.com)
      - When this page is open, the global audio is paused so it doesn't fight the video
  -->
  <div v-if="song">
    <!-- Back link -->
    <div class="px-6 pt-6">
      <router-link
        to="/videos"
        :class="[
          'text-sm inline-flex items-center gap-1 hover:underline',
          isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-black',
        ]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
        </svg>
        Back to Music Videos
      </router-link>
    </div>

    <!-- Video player -->
    <div class="px-6 pt-4">
      <div
        ref="playerWrap"
        class="relative w-full bg-black rounded-lg overflow-hidden shadow-2xl group"
      >
        <video
          ref="videoEl"
          :src="song.video"
          :poster="song.image"
          class="w-full aspect-video bg-black"
          @timeupdate="onTimeUpdate"
          @loadedmetadata="onLoadedMetadata"
          @play="isPlaying = true"
          @pause="isPlaying = false"
          @ended="onEnded"
          @click="togglePlay"
          playsinline
        />

        <!-- Center play overlay when paused -->
        <button
          v-if="!isPlaying"
          @click="togglePlay"
          class="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
          title="Play"
        >
          <span
            class="w-20 h-20 bg-[#1ed760] rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#3be477] transition-all shadow-2xl"
          >
            <svg viewBox="0 0 24 24" fill="black" class="w-9 h-9 ml-1">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>

        <!-- Custom controls overlay -->
        <div
          class="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 to-transparent flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
          :class="{ 'opacity-100': !isPlaying }"
        >
          <!-- Progress bar -->
          <div
            class="w-full h-1 bg-white/30 rounded-full cursor-pointer hover:h-1.5 transition-all"
            @click="seek"
          >
            <div
              class="h-full bg-[#1ed760] rounded-full"
              :style="{ width: progressPercent + '%' }"
            />
          </div>

          <div class="flex items-center gap-3 text-white text-xs">
            <button @click="togglePlay" title="Play / pause">
              <svg v-if="!isPlaying" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6">
                <path d="M8 5v14l11-7z" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            </button>

            <button @click="prev" title="Previous music video">
              <svg viewBox="0 0 16 16" fill="currentColor" class="w-5 h-5">
                <path
                  d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z"
                />
              </svg>
            </button>
            <button @click="next" title="Next music video">
              <svg viewBox="0 0 16 16" fill="currentColor" class="w-5 h-5">
                <path
                  d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z"
                />
              </svg>
            </button>

            <span class="tabular-nums opacity-80">
              {{ formatVideoTime(currentTime) }} / {{ formatVideoTime(duration) }}
            </span>

            <!-- Volume -->
            <div class="flex items-center gap-1 ml-auto">
              <svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4">
                <path
                  d="M9.741.85a.75.75 0 0 1 .375.65v13a.75.75 0 0 1-1.125.65l-6.925-4a3.642 3.642 0 0 1-1.33-4.967 3.639 3.639 0 0 1 1.33-1.332l6.925-4a.75.75 0 0 1 .75 0z"
                />
              </svg>
              <input
                type="range"
                min="0"
                max="100"
                :value="vol"
                @input="onVolumeInput"
                class="w-24 accent-[#1ed760]"
              />
              <span class="text-xs w-8">{{ vol }}%</span>
            </div>

            <button @click="toggleFullscreen" title="Fullscreen">
              <svg v-if="!isFullscreen" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                <path
                  d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"
                />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5">
                <path
                  d="M5 16h3v3h2v-5H5v2zm3-8H5v2h5V5H8v3zm6 11h2v-3h3v-2h-5v5zm2-11V5h-2v5h5V8h-3z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Title row + actions -->
    <div
      class="px-6 py-6 flex flex-wrap items-center gap-4 mt-2"
      :style="{
        background: isDark
          ? 'linear-gradient(180deg, rgba(220,20,140,0.25) 0%, transparent 100%)'
          : 'linear-gradient(180deg, rgba(220,20,140,0.15) 0%, transparent 100%)',
      }"
    >
      <img
        :src="song.image"
        :alt="song.artist"
        class="w-16 h-16 rounded object-cover shadow-lg"
      />
      <div class="min-w-0">
        <h1 :class="['text-2xl md:text-3xl font-black truncate', isDark ? 'text-white' : 'text-zinc-900']">
          {{ song.title }}
        </h1>
        <p :class="['text-sm', isDark ? 'text-zinc-300' : 'text-zinc-600']">
          {{ song.artist }} · Official Music Video
        </p>
      </div>

      <!-- Link to current song's Song Detail page -->
      <router-link
        :to="`/song/${song.id}`"
        :class="[
          'ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition-colors',
          isDark
            ? 'border border-zinc-400 text-white hover:border-white hover:bg-white/5'
            : 'border border-zinc-400 text-zinc-900 hover:border-black hover:bg-black/5',
        ]"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
          <path
            d="M12 3v9.28a4.39 4.39 0 0 0-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21 15 18.99 15 16.5V6h4V3h-7z"
          />
        </svg>
        Go to Song Detail
      </router-link>
    </div>

    <!-- Up next: other music videos -->
    <div class="px-6 pb-12 pt-6">
      <h2 :class="['text-2xl font-bold mb-4', isDark ? 'text-white' : 'text-zinc-900']">
        Up next
      </h2>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        <router-link
          v-for="rec in recommended"
          :key="rec.id"
          :to="`/video/${rec.id}`"
          :class="[
            'group rounded-md p-3 transition-colors cursor-pointer',
            isDark ? 'bg-[#181818] hover:bg-[#282828]' : 'bg-zinc-100 hover:bg-zinc-200',
          ]"
        >
          <div class="relative mb-2">
            <img
              :src="rec.image"
              :alt="rec.title"
              class="w-full aspect-video object-cover rounded"
            />
            <span
              class="absolute bottom-1.5 right-1.5 text-xs bg-black/70 text-white px-1.5 py-0.5 rounded"
            >
              {{ rec.duration }}
            </span>
          </div>
          <h3 :class="['font-bold text-sm truncate', isDark ? 'text-white' : 'text-zinc-900']">
            {{ rec.title }}
          </h3>
          <p :class="['text-xs truncate', isDark ? 'text-zinc-400' : 'text-zinc-600']">
            {{ rec.artist }}
          </p>
        </router-link>
      </div>
    </div>
  </div>

  <div
    v-else
    class="px-6 py-20 text-center"
    :class="isDark ? 'text-zinc-400' : 'text-zinc-500'"
  >
    Music video not found.
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Song, Theme } from '../types'

const props = defineProps<{
  songs: Song[]
  currentSong: Song
  setSong: (song: Song) => void
  togglePlay: () => void // global audio play/pause
  isPlaying: boolean // global audio playing state (we read this to know if we need to pause it)
  theme: Theme
}>()

const route = useRoute()
const router = useRouter()
const isDark = computed(() => props.theme === 'dark')

// The video being viewed is determined by the route param :id
const song = computed(() => props.songs.find((s) => s.id === Number(route.params.id)))

const recommended = computed(() =>
  props.songs.filter((s) => s.id !== song.value?.id).slice(0, 4),
)

// ---- Local video element state ----
const videoEl = ref<HTMLVideoElement | null>(null)
const playerWrap = ref<HTMLDivElement | null>(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const vol = ref(70)
const isFullscreen = ref(false)

const progressPercent = computed(() =>
  duration.value ? (currentTime.value / duration.value) * 100 : 0,
)

// ---- Video controls ----
const togglePlay = () => {
  const v = videoEl.value
  if (!v) return
  if (v.paused) {
    // Pause the global audio so audio + video don't play simultaneously
    if (props.isPlaying) props.togglePlay()
    v.play().catch((e) => console.warn('Video play failed:', e))
  } else {
    v.pause()
  }
}

const next = () => {
  if (!song.value) return
  const i = props.songs.findIndex((s) => s.id === song.value!.id)
  const nextSong = props.songs[(i + 1) % props.songs.length]!
  router.push(`/video/${nextSong.id}`)
}

const prev = () => {
  if (!song.value) return
  const i = props.songs.findIndex((s) => s.id === song.value!.id)
  const prevSong = props.songs[(i - 1 + props.songs.length) % props.songs.length]!
  router.push(`/video/${prevSong.id}`)
}

const seek = (e: MouseEvent) => {
  if (!videoEl.value || !duration.value) return
  const target = e.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const pct = (e.clientX - rect.left) / rect.width
  videoEl.value.currentTime = pct * duration.value
}

const onTimeUpdate = () => {
  if (videoEl.value) currentTime.value = videoEl.value.currentTime
}
const onLoadedMetadata = () => {
  if (videoEl.value) duration.value = videoEl.value.duration
}
const onEnded = () => {
  isPlaying.value = false
  next()
}

const onVolumeInput = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  vol.value = v
  if (videoEl.value) videoEl.value.volume = v / 100
}

// ---- Fullscreen ----
const toggleFullscreen = async () => {
  const wrap = playerWrap.value
  if (!wrap) return
  if (!document.fullscreenElement) {
    try {
      await wrap.requestFullscreen()
    } catch (e) {
      console.warn('Fullscreen failed', e)
    }
  } else {
    await document.exitFullscreen()
  }
}

const onFullscreenChange = () => {
  isFullscreen.value = document.fullscreenElement === playerWrap.value
}

const formatVideoTime = (t: number) => {
  if (!t || isNaN(t)) return '0:00'
  const m = Math.floor(t / 60)
  const s = Math.floor(t % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

// When the route changes (next/prev), reset playback state
watch(
  () => route.params.id,
  () => {
    isPlaying.value = false
    currentTime.value = 0
    duration.value = 0
  },
)

// When global audio starts playing, automatically pause the video
watch(
  () => props.isPlaying,
  (audioPlaying) => {
    if (audioPlaying && videoEl.value && !videoEl.value.paused) {
      videoEl.value.pause()
    }
  },
)

onMounted(() => {
  if (videoEl.value) videoEl.value.volume = vol.value / 100
  document.addEventListener('fullscreenchange', onFullscreenChange)
})
onUnmounted(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
})
</script>
