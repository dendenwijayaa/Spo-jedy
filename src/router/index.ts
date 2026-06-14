import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import SongDetail from '../views/SongDetail.vue'
import MusicVideo from '../views/MusicVideo.vue'
import VideoDetail from '../views/VideoDetail.vue'
import Profile from '../views/Profile.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/song/:id', component: SongDetail },
  { path: '/videos', component: MusicVideo },
  { path: '/video/:id', component: VideoDetail },
  { path: '/profile', component: Profile },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
