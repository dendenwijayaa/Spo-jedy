<template>
  <div>
    <!-- Hero header -->
    <div
      class="px-6 pt-12 pb-8 text-white relative overflow-hidden"
      style="background: linear-gradient(135deg, #7c3aed 0%, #dc148c 50%, #f59e0b 100%)"
    >
      <div class="relative z-10">
        <span class="text-xs font-bold uppercase tracking-widest opacity-80">Browse</span>
        <h1 class="text-6xl font-black tracking-tight mt-2 drop-shadow-lg">Music Videos</h1>
        <p class="text-sm opacity-80 mt-2 font-medium">{{ songs.length }} videos</p>
      </div>
      <!-- Decorative circles -->
      <div class="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-white/5 pointer-events-none"/>
      <div class="absolute -right-4 top-12 w-32 h-32 rounded-full bg-black/10 pointer-events-none"/>
    </div>

    <!-- Filter chips -->
    <div :class="['px-6 pt-5 pb-4 flex gap-2 flex-wrap sticky top-[57px] backdrop-blur-xl z-10 border-b', isDark ? 'bg-zinc-950/80 border-white/5' : 'bg-white/80 border-black/5']">
      <button v-for="chip in chips" :key="chip" :class="[
        'text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-200',
        chip === 'All'
          ? isDark ? 'bg-white text-black' : 'bg-zinc-900 text-white'
          : isDark ? 'bg-white/10 hover:bg-white/15 text-white' : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800',
      ]">{{ chip }}</button>
    </div>

    <!-- Video grid -->
    <div class="px-6 pb-12 pt-6">
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <router-link
          v-for="song in songs"
          :key="song.id"
          :to="`/video/${song.id}`"
          :class="[
            'group rounded-xl overflow-hidden transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
            isDark ? 'bg-zinc-900/60 hover:bg-zinc-800/80' : 'bg-zinc-50 hover:bg-zinc-100 shadow-sm hover:shadow-md',
          ]"
        >
          <div class="relative">
            <img
              :src="song.image"
              :alt="song.title"
              class="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <!-- Play overlay -->
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all duration-200">
              <div class="w-14 h-14 bg-[#1ed760] rounded-full flex items-center justify-center scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200 shadow-2xl">
                <svg viewBox="0 0 24 24" fill="black" class="w-6 h-6 ml-0.5" aria-hidden="true">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
            <!-- Duration badge -->
            <span class="absolute bottom-2 right-2 text-xs bg-black/75 text-white px-1.5 py-0.5 rounded font-mono">
              {{ song.duration }}
            </span>
          </div>
          <div class="p-3">
            <h3 :class="['font-bold text-sm truncate mb-0.5', isDark ? 'text-white' : 'text-zinc-900']">{{ song.title }}</h3>
            <p :class="['text-xs truncate', isDark ? 'text-zinc-400' : 'text-zinc-500']">{{ song.artist }}</p>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Song, Theme } from '../types'

const props = defineProps<{ songs: Song[]; theme: Theme }>()
const isDark = computed(() => props.theme === 'dark')
const chips = ['All', 'New Releases', 'Trending', 'Artists']
</script>
