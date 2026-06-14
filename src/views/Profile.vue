<template>
  <!--
    Profile Page - per assignment requirements:
      - Display username, profile image, theme preference
      - Change username
      - Upload profile image (compressed, max 1 MB, stored as blob URL/data URL)
      - Show progressive loading animation while compressing
      - Toggle theme (dark/light) which propagates to all pages
      - Persist everything to localStorage (handled by useProfile composable)
  -->
  <div>
    <!-- Hero header (theme-aware gradient) -->
    <div
      class="relative px-6 pt-16 pb-6 flex items-end gap-6"
      :style="{
        background: isDark
          ? 'linear-gradient(180deg, #1e6e3a 0%, rgba(0,0,0,0.4) 100%)'
          : 'linear-gradient(180deg, #6ee396 0%, rgba(255,255,255,0.4) 100%)',
        minHeight: '320px',
      }"
    >
      <!-- Avatar (uploaded image OR default initial badge) -->
      <div class="relative">
        <div
          class="w-52 h-52 rounded-full overflow-hidden bg-gradient-to-br from-[#1ed760] to-[#0d6e34] shadow-2xl flex items-center justify-center"
        >
          <img
            v-if="profileImage"
            :src="profileImage"
            :alt="username"
            class="w-full h-full object-cover"
          />
          <span v-else class="text-7xl font-black text-white">
            {{ initial }}
          </span>
        </div>

        <!-- Upload overlay button -->
        <button
          @click="triggerUpload"
          class="absolute bottom-2 right-2 w-12 h-12 rounded-full bg-[#1ed760] hover:bg-[#3be477] hover:scale-105 transition-all shadow-lg flex items-center justify-center"
          title="Upload new profile image"
        >
          <svg viewBox="0 0 24 24" fill="black" class="w-5 h-5">
            <path
              d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"
            />
          </svg>
        </button>

        <!-- Hidden file input -->
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="hidden"
          @change="onFileSelected"
        />
      </div>

      <div class="flex flex-col gap-2 pb-3 text-white">
        <span class="text-xs font-bold uppercase flex items-center gap-1">
          <svg viewBox="0 0 24 24" fill="#3d91f4" class="w-4 h-4">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
          </svg>
          Profile
        </span>

        <!-- Username (click to edit inline) -->
        <div v-if="!editingName" class="flex items-center gap-3 group">
          <h1 class="text-7xl font-black tracking-tight leading-none break-words">
            {{ username }}
          </h1>
          <button
            @click="startEdit"
            class="text-white/70 hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
            title="Edit username"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6">
              <path
                d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"
              />
            </svg>
          </button>
        </div>
        <div v-else class="flex items-center gap-2">
          <input
            ref="nameInput"
            v-model="nameDraft"
            @keydown.enter="commitEdit"
            @keydown.esc="cancelEdit"
            class="text-5xl md:text-6xl font-black tracking-tight bg-transparent border-b-2 border-white/70 focus:border-white outline-none text-white max-w-full"
            maxlength="40"
          />
          <button
            @click="commitEdit"
            class="px-3 py-1 rounded bg-[#1ed760] text-black text-sm font-bold hover:bg-[#3be477]"
          >
            Save
          </button>
          <button
            @click="cancelEdit"
            class="px-3 py-1 rounded bg-white/20 text-white text-sm font-bold hover:bg-white/30"
          >
            Cancel
          </button>
        </div>

        <p class="text-sm opacity-80 mt-3">
          {{ songs.length }} Public Playlists · 256 Followers · 184 Following
        </p>
      </div>
    </div>

    <!-- Action bar / settings -->
    <div
      class="px-6 py-6 flex flex-wrap items-center gap-4"
      :style="{
        background: isDark
          ? 'linear-gradient(180deg, #1e6e3a55 0%, transparent 100%)'
          : 'linear-gradient(180deg, #6ee39655 0%, transparent 100%)',
      }"
    >
      <button
        @click="triggerUpload"
        :class="[
          'px-6 py-1.5 rounded-full text-sm font-bold transition-colors',
          isDark
            ? 'border border-zinc-400 text-white hover:border-white'
            : 'border border-zinc-400 text-zinc-900 hover:border-black',
        ]"
      >
        Upload image
      </button>
      <button
        @click="startEdit"
        :class="[
          'px-6 py-1.5 rounded-full text-sm font-bold transition-colors',
          isDark
            ? 'border border-zinc-400 text-white hover:border-white'
            : 'border border-zinc-400 text-zinc-900 hover:border-black',
        ]"
      >
        Edit username
      </button>

      <!-- Theme toggle: changes UI everywhere via the shared composable -->
      <div
        :class="[
          'inline-flex items-center gap-1 p-1 rounded-full ml-auto',
          isDark ? 'bg-white/10' : 'bg-black/10',
        ]"
      >
        <button
          @click="setTheme('dark')"
          :class="[
            'px-4 py-1 rounded-full text-sm font-bold transition-colors flex items-center gap-1',
            theme === 'dark'
              ? 'bg-white text-black'
              : isDark
                ? 'text-white hover:bg-white/10'
                : 'text-zinc-700 hover:bg-black/5',
          ]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
            <path
              d="M12.34 2.02C6.59 1.82 2 6.42 2 12c0 5.52 4.48 10 10 10 3.71 0 6.93-2.02 8.66-5.02-7.51-.25-12.09-8.43-8.32-14.96z"
            />
          </svg>
          Dark
        </button>
        <button
          @click="setTheme('light')"
          :class="[
            'px-4 py-1 rounded-full text-sm font-bold transition-colors flex items-center gap-1',
            theme === 'light'
              ? 'bg-black text-white'
              : isDark
                ? 'text-white hover:bg-white/10'
                : 'text-zinc-700 hover:bg-black/5',
          ]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4">
            <path
              d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0c-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0c-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41a.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41a.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"
            />
          </svg>
          Light
        </button>
      </div>
    </div>

    <!-- Progressive loading bar shown during image processing -->
    <div v-if="uploading" class="px-6 pb-6">
      <div
        :class="[
          'rounded-lg p-4 flex items-center gap-4',
          isDark ? 'bg-white/5' : 'bg-black/5',
        ]"
      >
        <svg viewBox="0 0 24 24" class="w-5 h-5 text-[#1ed760] animate-spin">
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-dasharray="50 30"
          />
        </svg>
        <div class="flex-1">
          <div :class="['text-sm font-medium mb-2', isDark ? 'text-white' : 'text-zinc-900']">
            {{ uploadStatus }}
          </div>
          <!-- Progress bar -->
          <div
            :class="['h-1.5 rounded-full overflow-hidden', isDark ? 'bg-white/10' : 'bg-black/10']"
          >
            <div
              class="h-full bg-[#1ed760] transition-all duration-200"
              :style="{ width: uploadProgress + '%' }"
            />
          </div>
        </div>
        <span :class="['text-xs tabular-nums w-10 text-right', isDark ? 'text-zinc-300' : 'text-zinc-600']">
          {{ uploadProgress }}%
        </span>
      </div>
    </div>

    <!-- Error message (file too large, etc.) -->
    <div v-if="error" class="px-6 pb-6">
      <div class="rounded-lg p-3 bg-red-500/20 border border-red-500/40 text-red-400 text-sm">
        {{ error }}
      </div>
    </div>

    <!-- Stored profile data summary -->
    <div class="px-6 pb-10">
      <h2 :class="['text-2xl font-bold mb-4', isDark ? 'text-white' : 'text-zinc-900']">
        Stored Profile Data
      </h2>
      <div
        :class="[
          'rounded-lg p-5 grid grid-cols-1 md:grid-cols-3 gap-4',
          isDark ? 'bg-[#181818]' : 'bg-zinc-100',
        ]"
      >
        <div>
          <div :class="['text-xs uppercase tracking-wider mb-1', isDark ? 'text-zinc-400' : 'text-zinc-500']">
            Username
          </div>
          <div :class="['font-semibold', isDark ? 'text-white' : 'text-zinc-900']">
            {{ username }}
          </div>
        </div>
        <div>
          <div :class="['text-xs uppercase tracking-wider mb-1', isDark ? 'text-zinc-400' : 'text-zinc-500']">
            Profile Image
          </div>
          <div :class="['font-semibold', isDark ? 'text-white' : 'text-zinc-900']">
            {{ profileImage ? `${(estimatedSizeKB).toFixed(1)} KB (compressed)` : 'No image set' }}
          </div>
        </div>
        <div>
          <div :class="['text-xs uppercase tracking-wider mb-1', isDark ? 'text-zinc-400' : 'text-zinc-500']">
            Theme
          </div>
          <div :class="['font-semibold capitalize', isDark ? 'text-white' : 'text-zinc-900']">
            {{ theme }} mode
          </div>
        </div>
      </div>
      <p :class="['text-xs mt-3', isDark ? 'text-zinc-500' : 'text-zinc-500']">
        Persisted to <code>localStorage</code> under key
        <code>spojedy_profile</code>.
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { useProfile, type Theme } from '../composables/useProfile'
import type { Song } from '../types'

defineProps<{
  songs: Song[]
}>()

// Shared reactive state from the composable; mutations are auto-persisted to localStorage
const { username, profileImage, theme } = useProfile()

const isDark = computed(() => theme.value === 'dark')
const initial = computed(() => username.value.charAt(0).toUpperCase() || '?')

// Estimate size of the stored data URL in KB (every 4 base64 chars ≈ 3 bytes)
const estimatedSizeKB = computed(() => {
  if (!profileImage.value) return 0
  // Strip the "data:image/jpeg;base64," prefix
  const b64 = profileImage.value.split(',')[1] || ''
  return (b64.length * 0.75) / 1024
})

// ---- Username editing ----
const editingName = ref(false)
const nameDraft = ref(username.value)
const nameInput = ref<HTMLInputElement | null>(null)

const startEdit = async () => {
  nameDraft.value = username.value
  editingName.value = true
  await nextTick()
  nameInput.value?.focus()
  nameInput.value?.select()
}
const commitEdit = () => {
  const v = nameDraft.value.trim()
  if (v) username.value = v
  editingName.value = false
}
const cancelEdit = () => {
  editingName.value = false
}

const setTheme = (t: Theme) => {
  theme.value = t
}

// ---- Image upload + compression ----
const fileInput = ref<HTMLInputElement | null>(null)
const uploading = ref(false)
const uploadProgress = ref(0)
const uploadStatus = ref('')
const error = ref('')

const MAX_BYTES = 1 * 1024 * 1024 // 1 MB cap per assignment

const triggerUpload = () => {
  error.value = ''
  fileInput.value?.click()
}

/**
 * Compress an image File to a JPEG data URL under MAX_BYTES.
 * Uses an offscreen <canvas> to progressively reduce resolution and quality
 * until the resulting payload fits the size limit.
 *
 * Returns a base64 data URL which doubles as a "blob reference"
 * (it can be used as <img src> directly).
 */
const compressImage = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()

    reader.onload = (ev) => {
      img.src = ev.target?.result as string
    }
    reader.onerror = () => reject(new Error('Could not read file'))

    img.onload = () => {
      // Step 1: read original dimensions
      uploadProgress.value = 30
      uploadStatus.value = 'Resizing image…'

      // Cap dimensions at 1024×1024 to start; we may shrink further if needed.
      let maxDim = 1024
      let quality = 0.85
      let dataUrl = ''

      // Helper: render to canvas at the given max dimension and quality
      const render = (dim: number, q: number): string => {
        const canvas = document.createElement('canvas')
        const ratio = Math.min(dim / img.width, dim / img.height, 1)
        canvas.width = Math.round(img.width * ratio)
        canvas.height = Math.round(img.height * ratio)
        const ctx = canvas.getContext('2d')
        if (!ctx) throw new Error('Canvas 2D context unavailable')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL('image/jpeg', q)
      }

      // Step 2: progressively reduce until under 1 MB
      try {
        // First attempt
        dataUrl = render(maxDim, quality)
        let attempt = 0
        const maxAttempts = 8
        // Iterate, lowering quality first then dimensions, until we fit
        while (dataUrlBytes(dataUrl) > MAX_BYTES && attempt < maxAttempts) {
          attempt++
          uploadProgress.value = 30 + Math.round((attempt / maxAttempts) * 60)
          uploadStatus.value = `Compressing (attempt ${attempt})…`
          if (quality > 0.5) {
            quality -= 0.1
          } else {
            maxDim = Math.round(maxDim * 0.8)
          }
          dataUrl = render(maxDim, quality)
        }
        if (dataUrlBytes(dataUrl) > MAX_BYTES) {
          reject(new Error('Could not compress under 1 MB. Try a smaller image.'))
          return
        }
        uploadProgress.value = 100
        uploadStatus.value = 'Done'
        resolve(dataUrl)
      } catch (e) {
        reject(e as Error)
      }
    }
    img.onerror = () => reject(new Error('Invalid image file'))

    reader.readAsDataURL(file)
  })
}

// Approximate byte size of a base64 data URL
const dataUrlBytes = (url: string): number => {
  const b64 = url.split(',')[1] || ''
  return Math.floor(b64.length * 0.75)
}

const onFileSelected = async (e: Event) => {
  error.value = ''
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    error.value = 'Please select an image file.'
    return
  }

  uploading.value = true
  uploadProgress.value = 5
  uploadStatus.value = 'Reading file…'

  // Tiny artificial delay so the progress bar is visible even on fast machines
  await new Promise((r) => setTimeout(r, 150))
  uploadProgress.value = 15

  try {
    const compressed = await compressImage(file)
    profileImage.value = compressed // composable persists to localStorage automatically
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Upload failed'
  } finally {
    // Reset the file input so the same file can be re-selected later
    if (fileInput.value) fileInput.value.value = ''
    setTimeout(() => {
      uploading.value = false
      uploadProgress.value = 0
      uploadStatus.value = ''
    }, 400)
  }
}
</script>
