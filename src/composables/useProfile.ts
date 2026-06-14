// useProfile.ts
// Shared reactive profile state (username, profile image blob, theme) backed by localStorage.
// Used across all pages so changes in Profile.vue propagate everywhere immediately.

import { ref, watch } from 'vue'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'spojedy_profile'

interface StoredProfile {
  username: string
  profileImage: string | null // data URL of compressed image (acts as blob reference)
  theme: Theme
}

// Initialize from localStorage if present, otherwise sensible defaults
const loadInitial = (): StoredProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as StoredProfile
      return {
        username: parsed.username || 'Anonymous User',
        profileImage: parsed.profileImage || null,
        theme: parsed.theme === 'light' ? 'light' : 'dark',
      }
    }
  } catch (e) {
    console.warn('Failed to load profile from localStorage', e)
  }
  return { username: 'Anonymous User', profileImage: null, theme: 'dark' }
}

const initial = loadInitial()

// Module-level singletons so all components share the same state
const username = ref<string>(initial.username)
const profileImage = ref<string | null>(initial.profileImage)
const theme = ref<Theme>(initial.theme)

// Persist any change back to localStorage
watch(
  [username, profileImage, theme],
  ([u, p, t]) => {
    try {
      const payload: StoredProfile = { username: u, profileImage: p, theme: t }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch (e) {
      console.warn('Failed to persist profile to localStorage', e)
    }
  },
  { deep: false },
)

export function useProfile() {
  return { username, profileImage, theme }
}
