<template>
  <aside class="w-[280px] flex-shrink-0 flex flex-col gap-2 min-h-0">
    <!-- Top nav box -->
    <div :class="['rounded-xl p-2 backdrop-blur-sm', isDark ? 'bg-zinc-900/80 border border-white/5' : 'bg-white/80 border border-black/5 shadow-sm']">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :class="[
          'flex items-center gap-4 px-4 py-2.5 rounded-lg transition-all duration-200 group',
          isDark
            ? $route.path === item.to ? 'text-white bg-white/10' : 'text-zinc-400 hover:text-white hover:bg-white/5'
            : $route.path === item.to ? 'text-zinc-900 bg-black/8' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/5',
        ]"
      >
        <span :class="['w-5 h-5 flex-shrink-0 transition-colors duration-200', $route.path === item.to ? 'text-[#1ed760]' : '']" v-html="item.icon" />
        <span class="font-semibold text-sm">{{ item.label }}</span>
        <span v-if="$route.path === item.to" class="ml-auto w-1 h-4 rounded-full bg-[#1ed760]" />
      </router-link>
    </div>

    <!-- Library box -->
    <div :class="['rounded-xl flex-1 flex flex-col min-h-0 backdrop-blur-sm', isDark ? 'bg-zinc-900/80 border border-white/5' : 'bg-white/80 border border-black/5 shadow-sm']">
      <!-- Library header -->
      <div class="px-4 pt-4 pb-3 flex items-center justify-between flex-shrink-0">
        <button :class="['flex items-center gap-3 transition-colors duration-200 font-semibold text-sm', isDark ? 'text-zinc-400 hover:text-white' : 'text-zinc-500 hover:text-zinc-900']">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M14.5 2.134a1 1 0 0 1 1 0l6 3.464a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V3a1 1 0 0 1 .5-.866zM16 4.732V20h3V6.464l-3-1.732zM3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zm6 0a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1z"/>
          </svg>
          Your Library
        </button>
        <button
          :class="['w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200', isDark ? 'text-zinc-400 hover:text-white hover:bg-white/10' : 'text-zinc-500 hover:text-zinc-900 hover:bg-black/8']"
          title="Create playlist"
          aria-label="Create playlist"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M15.25 8a.75.75 0 0 1-.75.75H8.75v5.75a.75.75 0 0 1-1.5 0V8.75H1.5a.75.75 0 0 1 0-1.5h5.75V1.5a.75.75 0 0 1 1.5 0v5.75h5.75a.75.75 0 0 1 .75.75z"/>
          </svg>
        </button>
      </div>

      <!-- Library items -->
      <div class="flex-1 overflow-y-auto px-2 pb-2 scroll-area-sidebar space-y-0.5">
        <!-- Profile -->
        <router-link to="/profile" :class="libItemClass">
          <div v-if="!profileImage" class="w-11 h-11 rounded-lg bg-gradient-to-br from-[#1ed760] to-[#0d6e34] flex-shrink-0 flex items-center justify-center text-black font-bold text-base shadow-md">
            {{ usernameInitial }}
          </div>
          <img v-else :src="profileImage" :alt="username" class="w-11 h-11 rounded-lg object-cover flex-shrink-0 shadow-md" />
          <div class="flex-1 min-w-0 text-left">
            <p :class="['font-semibold text-sm truncate', isDark ? 'text-white' : 'text-zinc-900']">Your Profile</p>
            <p :class="['text-xs truncate mt-0.5', isDark ? 'text-zinc-500' : 'text-zinc-500']">Profile • {{ username }}</p>
          </div>
        </router-link>

        <!-- Music Videos shortcut -->
        <router-link to="/videos" :class="libItemClass">
          <div class="w-11 h-11 rounded-lg bg-gradient-to-br from-violet-600 to-pink-600 flex-shrink-0 flex items-center justify-center shadow-md">
            <svg class="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <div class="flex-1 min-w-0 text-left">
            <p :class="['font-semibold text-sm truncate', isDark ? 'text-white' : 'text-zinc-900']">Music Videos</p>
            <p :class="['text-xs truncate mt-0.5', isDark ? 'text-zinc-500' : 'text-zinc-500']">Playlist • {{ songs.length }} videos</p>
          </div>
        </router-link>

        <!-- Divider -->
        <div :class="['mx-2 my-2 h-px', isDark ? 'bg-white/8' : 'bg-black/6']" />

        <!-- Song items -->
        <router-link
          v-for="song in songs.slice(0, 6)"
          :key="song.id"
          :to="`/song/${song.id}`"
          :class="libItemClass"
        >
          <div class="relative flex-shrink-0">
            <img :src="song.image" :alt="song.title" class="w-11 h-11 rounded-lg object-cover shadow-md" />
            <!-- Playing indicator overlay -->
            <div v-if="currentSong.id === song.id" class="absolute inset-0 rounded-lg bg-black/40 flex items-center justify-center">
              <span class="flex gap-0.5 items-end h-3.5">
                <span class="w-0.5 bg-[#1ed760] rounded-full animate-eq-1" style="height:60%"/>
                <span class="w-0.5 bg-[#1ed760] rounded-full animate-eq-2" style="height:100%"/>
                <span class="w-0.5 bg-[#1ed760] rounded-full animate-eq-3" style="height:40%"/>
              </span>
            </div>
          </div>
          <div class="flex-1 min-w-0 text-left">
            <p :class="['font-semibold text-sm truncate', currentSong.id === song.id ? 'text-[#1ed760]' : isDark ? 'text-white' : 'text-zinc-900']">
              {{ song.title }}
            </p>
            <p :class="['text-xs truncate mt-0.5', isDark ? 'text-zinc-500' : 'text-zinc-500']">Single • {{ song.artist }}</p>
          </div>
        </router-link>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Song } from '../types'

const props = defineProps<{
  songs: Song[]
  currentSong: Song
  username: string
  profileImage: string | null
  theme: 'dark' | 'light'
}>()

const isDark = computed(() => props.theme === 'dark')
const usernameInitial = computed(() => (props.username?.[0] || 'A').toUpperCase())

const libItemClass = computed(() => [
  'w-full flex items-center gap-3 p-2 rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]',
  isDark.value ? 'hover:bg-white/8' : 'hover:bg-black/5',
])

const navItems = [
  {
    to: '/',
    label: 'Home',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33zm-2-1.732a3 3 0 0 1 3 0l7.5 4.33a2 2 0 0 1 1 1.732V21a1 1 0 0 1-1 1h-6.5a1 1 0 0 1-1-1v-6h-3v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7.577a2 2 0 0 1 1-1.732l7.5-4.33z"/></svg>`,
  },
  {
    to: '/videos',
    label: 'Music Videos',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M21 3H3c-1.11 0-2 .89-2 2v12c0 1.1.89 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.11-.9-2-2-2zm0 14H3V5h18v12zm-5-6l-7 4V7z"/></svg>`,
  },
  {
    to: '/profile',
    label: 'Profile',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,
  },
]
</script>

<style scoped>
.scroll-area-sidebar::-webkit-scrollbar { width: 4px; }
.scroll-area-sidebar::-webkit-scrollbar-track { background: transparent; }
.scroll-area-sidebar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }
.scroll-area-sidebar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.25); }
:global(html.light) .scroll-area-sidebar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); }

@keyframes eq1 { 0%,100%{height:60%} 50%{height:20%} }
@keyframes eq2 { 0%,100%{height:100%} 50%{height:50%} }
@keyframes eq3 { 0%,100%{height:40%} 50%{height:80%} }
.animate-eq-1 { animation: eq1 0.8s ease-in-out infinite; }
.animate-eq-2 { animation: eq2 0.6s ease-in-out infinite; }
.animate-eq-3 { animation: eq3 0.9s ease-in-out infinite; }
</style>
