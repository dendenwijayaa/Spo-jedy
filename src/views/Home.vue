<template>
  <div class="px-6 pb-10">
    <!-- Greeting -->
    <h1 :class="['text-3xl font-bold mt-2 mb-6', isDark ? 'text-white' : 'text-zinc-900']">
      {{ greeting }}
    </h1>

    <!-- Quick picks grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-10">
      <router-link
        v-for="song in quickPicks"
        :key="song.id"
        :to="`/song/${song.id}`"
        :class="[
          'group flex items-center gap-0 rounded-md overflow-hidden transition-all duration-200 relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
          isDark ? 'bg-white/8 hover:bg-white/15' : 'bg-zinc-100/80 hover:bg-zinc-200/80',
        ]"
      >
        <img :src="song.image" :alt="song.title" class="w-16 h-16 object-cover flex-shrink-0" />
        <span :class="['font-semibold text-sm truncate flex-1 px-4', isDark ? 'text-white' : 'text-zinc-900']">
          {{ song.title }}
        </span>
        <button
          class="absolute right-3 w-11 h-11 bg-[#1ed760] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-105 hover:bg-[#3be477] transition-all duration-200 shadow-xl translate-y-1 group-hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          @click.prevent="setSong(song); if (!isPlaying) togglePlay()"
          aria-label="Play"
        >
          <svg viewBox="0 0 24 24" fill="black" class="w-4 h-4 ml-0.5" aria-hidden="true">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </button>
      </router-link>
    </div>

    <!-- Made For You -->
    <section class="mb-10">
      <div class="flex items-center justify-between mb-5">
        <h2 :class="['text-2xl font-bold', isDark ? 'text-white' : 'text-zinc-900']">Made For You</h2>
        <span :class="['text-xs font-bold uppercase tracking-wider', isDark ? 'text-zinc-400' : 'text-zinc-500']">
          {{ songs.length }} songs
        </span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        <router-link
          v-for="song in songs"
          :key="song.id"
          :to="`/song/${song.id}`"
          :class="[
            'group rounded-xl p-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
            isDark ? 'bg-zinc-900/60 hover:bg-zinc-800/80' : 'bg-zinc-50 hover:bg-zinc-100 shadow-sm hover:shadow-md',
          ]"
        >
          <div class="relative mb-4">
            <img
              :src="song.image"
              :alt="song.title"
              class="w-full aspect-square object-cover rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <button
              @click.prevent="setSong(song); if (!isPlaying) togglePlay()"
              class="absolute bottom-2 right-2 w-11 h-11 bg-[#1ed760] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-110 hover:bg-[#3be477] transition-all duration-200 shadow-2xl translate-y-2 group-hover:translate-y-0 focus:outline-none"
              aria-label="Play"
            >
              <svg viewBox="0 0 24 24" fill="black" class="w-4 h-4 ml-0.5" aria-hidden="true">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>
          <h3 :class="['font-bold text-sm truncate mb-1', isDark ? 'text-white' : 'text-zinc-900']">{{ song.title }}</h3>
          <p :class="['text-xs truncate', isDark ? 'text-zinc-400' : 'text-zinc-500']">{{ song.artist }}</p>
        </router-link>
      </div>
    </section>

    <!-- Music Videos -->
    <section class="mb-6">
      <div class="flex items-center justify-between mb-5">
        <router-link to="/videos" :class="['text-2xl font-bold hover:underline transition-colors', isDark ? 'text-white' : 'text-zinc-900']">
          Music Videos
        </router-link>
        <router-link to="/videos" :class="['text-xs font-bold uppercase tracking-wider hover:underline transition-colors', isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900']">
          Show all
        </router-link>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        <router-link
          v-for="song in songs.slice(0, 6)"
          :key="`v-${song.id}`"
          :to="`/video/${song.id}`"
          :class="[
            'group rounded-xl p-4 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
            isDark ? 'bg-zinc-900/60 hover:bg-zinc-800/80' : 'bg-zinc-50 hover:bg-zinc-100 shadow-sm hover:shadow-md',
          ]"
        >
          <div class="relative mb-4">
            <img
              :src="song.image"
              :alt="song.title"
              class="w-full aspect-square object-cover rounded-full shadow-xl transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <!-- Video play overlay -->
            <div class="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/30 flex items-center justify-center transition-all duration-200">
              <div class="w-10 h-10 bg-black/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 24 24" fill="white" class="w-5 h-5 ml-0.5" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
          </div>
          <h3 :class="['font-bold text-sm truncate text-center mb-1', isDark ? 'text-white' : 'text-zinc-900']">{{ song.artist }}</h3>
          <p :class="['text-xs text-center', isDark ? 'text-zinc-400' : 'text-zinc-500']">Artist</p>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Song, Theme } from '../types'

const props = defineProps<{
  songs: Song[]
  currentSong: Song
  isPlaying: boolean
  togglePlay: () => void
  setSong: (song: Song) => void
  theme: Theme
}>()

const isDark = computed(() => props.theme === 'dark')
const quickPicks = computed(() => props.songs.slice(0, 6))

const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
})
</script>
