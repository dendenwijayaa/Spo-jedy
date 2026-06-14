<template>
  <div
    :class="[
      'h-screen flex flex-col overflow-hidden font-sans antialiased',
      isDark ? 'bg-zinc-950 text-white' : 'bg-zinc-100 text-zinc-900',
    ]"
  >
    <div class="flex-1 flex gap-2 p-2 pb-0 min-h-0">
      <Sidebar
        :songs="songs"
        :currentSong="currentSong"
        :username="username"
        :profileImage="profileImage"
        :theme="theme"
      />
      <main
        :class="[
          'flex-1 rounded-xl overflow-y-auto relative scroll-area',
          isDark ? 'bg-gradient-to-b from-zinc-900 to-zinc-950' : 'bg-gradient-to-b from-white to-zinc-50',
        ]"
      >
        <TopBar :username="username" :profileImage="profileImage" :theme="theme" />
        <router-view
          :songs="songs"
          :currentSong="currentSong"
          :isPlaying="isPlaying"
          :volume="volume"
          :currentTime="currentTime"
          :duration="duration"
          :progress="progress"
          :togglePlay="togglePlay"
          :nextSong="nextSong"
          :prevSong="prevSong"
          :formatTime="formatTime"
          :setSong="(song: Song) => (currentSong = song)"
          :setVolume="(v: number) => (volume = v)"
          :theme="theme"
        />
        <audio ref="audioPlayer"></audio>
      </main>
    </div>

    <NowPlayingBar
      :currentSong="currentSong"
      :isPlaying="isPlaying"
      :volume="volume"
      :currentTime="currentTime"
      :duration="duration"
      :progress="progress"
      :togglePlay="togglePlay"
      :nextSong="nextSong"
      :prevSong="prevSong"
      :formatTime="formatTime"
      :setVolume="(v: number) => (volume = v)"
      :setCurrentTime="setCurrentTime"
      :theme="theme"
      :shuffleActive="shuffleActive"
      :repeatActive="repeatActive"
      @toggleShuffle="shuffleActive = !shuffleActive"
      @toggleRepeat="repeatActive = !repeatActive"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import TopBar from './components/TopBar.vue'
import NowPlayingBar from './components/NowPlayingBar.vue'
import { useProfile } from './composables/useProfile'
import type { Song } from './types'

const songs: Song[] = [
  {
    id: 1,
    title: 'Omote',
    artist: 'Yuki Chiba',
    album: 'Star',
    image: 'https://res.cloudinary.com/du6drewkv/image/upload/v1779035149/omote_ryrwfc.png',
    year: '2024',
    audio: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779035257/%E5%8D%83%E8%91%89%E9%9B%84%E5%96%9C_Yuki_Chiba_%E3%83%BC_%E9%87%8D%E3%81%A6%E3%81%87_Omote_Official_Music_Video_wvbanw.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779035041/qian-xie-xiong-xi-yuki-chiba-zhong-tee-omote-official-music-video-1440-ytshorts.savetube.me_btezdx.mp4',
    duration: '1:56',
  },
  {
    id: 2,
    title: 'You Got Jokes',
    artist: 'Khantrast',
    album: 'You Got Jokes',
    image: 'https://res.cloudinary.com/du6drewkv/image/upload/v1779034017/ygj_s2w3tj.jpg',
    year: '2022',
    audio: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779034188/Khantrast_-_You_Got_Jokes_Official_AMV_rjkazy.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779033910/khantrast-you-got-jokes-official-amv-1080-ytshorts.savetube.me_bxkoe4.mp4',
    duration: '2:25',
  },
  {
    id: 3,
    title: 'アイドル',
    artist: 'YOASOBI',
    album: 'THE BOOK 3',
    image: 'https://res.cloudinary.com/du6drewkv/image/upload/q_auto/f_auto/v1779036984/yoasobi_cf2qfb.jpg',
    year: '2023',
    audio: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779036869/YOASOBI_%E3%82%A2%E3%82%A4%E3%83%89%E3%83%AB_Official_Music_Video_wi4fye.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779036698/yoasobi-aitoru-official-music-video-1080-ytshorts.savetube.me_b03ojs.mp4',
    duration: '3:32',
  },
  {
    id: 4,
    title: 'Kicau Mania',
    artist: 'Maman Fvndy',
    album: 'Kicau Mania',
    image: 'https://ik.imagekit.io/denden123/WhatsApp%20Image%202026-05-03%20at%206.40.22%20PM.jpeg',
    year: '2026',
    audio: 'https://ik.imagekit.io/denden123/DJ%20KICAU%20KICAU%20KICAU%20MANIA%20SLOW%20VIRAL%20TIKTOK%20FULL%20SONG%20MAMAN%20FVNDY%202026%20-%20Maman%20Fvndy%20Rmx.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1778093808/DJ_KICAU_KICAU_KICAU_MANIA_SLOW_VIRAL_TIKTOK_FULL_SONG_MAMAN_FVNDY_2026_q7fnct.mp4',
    duration: '3:28',
  },
  {
    id: 5,
    title: 'like JENNIE',
    artist: 'JENNIE',
    album: 'Ruby',
    image: 'https://res.cloudinary.com/du6drewkv/image/upload/q_auto/f_auto/v1779038160/ruby_salnth.jpg',
    year: '2025',
    audio: 'https://res.cloudinary.com/du6drewkv/video/upload/q_auto/f_auto/v1779038091/JENNIE_-_like_JENNIE_Official_Lyric_Video_h3nudm.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1779038077/JENNIE_-_like_JENNIE_Official_Video_mlelec.mp4',
    duration: '4:15',
  },
  {
    id: 6,
    title: 'Godzilla',
    artist: 'Eminem,Juice WRLD',
    album: 'Music To Be Murdered By',
    image: 'https://res.cloudinary.com/du6drewkv/image/upload/v1778094653/godzilla_z5xpov.jpg',
    year: '2020',
    audio: 'https://res.cloudinary.com/du6drewkv/video/upload/v1778094647/Eminem_-_Godzilla_ft._Juice_WRLD_Official_Music_Video_krnute.mp3',
    video: 'https://res.cloudinary.com/du6drewkv/video/upload/v1778094636/Eminem_-_Godzilla_ft._Juice_WRLD_Official_Music_Video_diypc1.mp4',
    duration: '4:15',
  },
]

const audioPlayer = ref<HTMLAudioElement | null>(null)
const currentSong = ref<Song>(songs[0]!)
const isPlaying = ref(false)
const volume = ref(70)
const currentTime = ref(0)
const duration = ref(0)

const route = useRoute()
const { username, profileImage, theme } = useProfile()
const isDark = computed(() => theme.value === 'dark')

const applyThemeClass = (t: 'dark' | 'light') => {
  const root = document.documentElement
  if (t === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}
watch(theme, applyThemeClass, { immediate: false })
onMounted(() => applyThemeClass(theme.value))

// Shuffle & repeat
const shuffleActive = ref(false)
const repeatActive = ref(false)
const shuffleHistory = ref<number[]>([])

const togglePlay = () => {
  if (!audioPlayer.value) return
  if (currentSong.value.audio) {
    audioPlayer.value.src = currentSong.value.audio
  }
  if (isPlaying.value) {
    audioPlayer.value.pause()
  } else {
    audioPlayer.value.play().catch((e: unknown) => console.warn('Audio play failed:', e))
  }
  isPlaying.value = !isPlaying.value
}

const nextSong = () => {
  if (repeatActive.value) {
    if (audioPlayer.value) {
      audioPlayer.value.currentTime = 0
      audioPlayer.value.play().catch((e: unknown) => console.warn('Audio play failed:', e))
      isPlaying.value = true
    }
    return
  }
  if (shuffleActive.value) {
    const remaining = songs.filter(
      (s) => s.id !== currentSong.value.id && !shuffleHistory.value.includes(s.id),
    )
    if (remaining.length === 0) {
      shuffleHistory.value = []
      const pool = songs.filter((s) => s.id !== currentSong.value.id)
      currentSong.value = pool[Math.floor(Math.random() * pool.length)]!
    } else {
      currentSong.value = remaining[Math.floor(Math.random() * remaining.length)]!
    }
    shuffleHistory.value.push(currentSong.value.id)
    return
  }
  const i = songs.findIndex((s) => s.id === currentSong.value.id)
  currentSong.value = songs[(i + 1) % songs.length]!
}

const prevSong = () => {
  if (shuffleActive.value && shuffleHistory.value.length > 1) {
    shuffleHistory.value.pop()
    const prevId = shuffleHistory.value[shuffleHistory.value.length - 1]!
    shuffleHistory.value.pop()
    currentSong.value = songs.find((s) => s.id === prevId) ?? songs[0]!
    return
  }
  const i = songs.findIndex((s) => s.id === currentSong.value.id)
  currentSong.value = songs[(i - 1 + songs.length) % songs.length]!
}

const formatTime = (time: number) => {
  if (!time) return '0:00'
  const m = Math.floor(time / 60)
  const s = Math.floor(time % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

watch(currentSong, (song: Song) => {
  if (!audioPlayer.value) return
  if (!song.audio) {
    audioPlayer.value.pause()
    isPlaying.value = false
    return
  }
  audioPlayer.value.src = song.audio
  audioPlayer.value.play().catch((e: unknown) => console.warn('Audio play failed:', e))
  isPlaying.value = true
})

const setCurrentTime = (t: number) => {
  if (!audioPlayer.value) return
  audioPlayer.value.currentTime = t
  currentTime.value = t
}

onMounted(() => {
  if (!audioPlayer.value) return
  const audio = audioPlayer.value
  if (currentSong.value.audio) audio.src = currentSong.value.audio
  audio.volume = volume.value / 100
  audio.addEventListener('timeupdate', () => (currentTime.value = audio.currentTime))
  audio.addEventListener('loadedmetadata', () => (duration.value = audio.duration))
  audio.addEventListener('ended', () => {
    isPlaying.value = false
    nextSong()
  })
})

const progress = computed(() =>
  duration.value ? (currentTime.value / duration.value) * 100 : 0,
)

watch(volume, (val: number) => {
  if (!audioPlayer.value) return
  audioPlayer.value.volume = val / 100
})
</script>

<style>
:root {
  font-family: 'CircularSp', 'Circular', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
body { background: #09090b; }
html.light body { background: #f4f4f5; }
.scroll-area::-webkit-scrollbar { width: 4px; }
.scroll-area::-webkit-scrollbar-track { background: transparent; }
.scroll-area::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
.scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
html.light .scroll-area::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); }
html.light .scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(0,0,0,0.2); }
* { -webkit-tap-highlight-color: transparent; }
</style>
