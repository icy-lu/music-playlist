import { defineStore } from 'pinia'
import { seedSongs } from '../data/seed'

export const STORAGE_KEY = 'music-playlist:v1'

// Read the persisted snapshot once at start up. Any malformed payload is ignored
// so the app always boots with a usable song list.
function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || !Array.isArray(data.songs)) return null
    return data
  } catch (error) {
    console.warn('[playlist] failed to read storage', error)
    return null
  }
}

// Convert "3:45" or "225" into seconds.
export function toSeconds(value) {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.max(0, Math.round(value))
  }
  const text = String(value || '').trim()
  if (!text) return 0
  const parts = text.split(':').map((part) => Number(part))
  if (parts.some((part) => Number.isNaN(part))) return 0
  return parts.reduce((total, part) => total * 60 + part, 0)
}

export function formatDuration(seconds) {
  const total = Math.max(0, Math.round(seconds || 0))
  const minutes = Math.floor(total / 60)
  const rest = total % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export function formatTotalDuration(seconds) {
  const total = Math.max(0, Math.round(seconds || 0))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  if (hours > 0) return `${hours} 小时 ${minutes} 分`
  return `${minutes} 分钟`
}

const cached = readStorage()

export const usePlaylistStore = defineStore('playlist', {
  state: () => ({
    // user data
    songs: cached && cached.songs.length ? cached.songs : seedSongs(),
    // list controls
    query: '',
    filter: cached?.filter || 'all',
    sortBy: cached?.sortBy || 'default',
    viewMode: cached?.viewMode || 'card',
    // selection for batch operations
    selectedIds: [],
    // transient UI state
    formOpen: false,
    editingId: null,
    confirm: null,
    toast: null
  }),

  getters: {
    filteredSongs(state) {
      const keyword = state.query.trim().toLowerCase()
      const list = state.songs.filter((song) => {
        if (state.filter === 'favorite' && !song.favorite) return false
        if (state.filter === 'unfavorite' && song.favorite) return false
        if (state.filter === 'topRated' && song.rating < 4) return false
        if (!keyword) return true
        const haystack = [song.title, song.artist, song.album, song.genre]
          .join(' ')
          .toLowerCase()
        return haystack.includes(keyword)
      })

      const sorted = [...list]
      if (state.sortBy === 'title') {
        sorted.sort((a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN'))
      } else if (state.sortBy === 'durationDesc') {
        sorted.sort((a, b) => b.duration - a.duration)
      } else if (state.sortBy === 'ratingDesc') {
        sorted.sort((a, b) => b.rating - a.rating)
      } else if (state.sortBy === 'recent') {
        sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
      }
      return sorted
    },

    totalCount: (state) => state.songs.length,
    favoriteCount: (state) => state.songs.filter((song) => song.favorite).length,
    totalDuration: (state) => state.songs.reduce((sum, song) => sum + song.duration, 0),
    averageRating(state) {
      if (!state.songs.length) return 0
      const sum = state.songs.reduce((acc, song) => acc + song.rating, 0)
      return Math.round((sum / state.songs.length) * 10) / 10
    },
    selectedCount: (state) => state.selectedIds.length,
    editingSong(state) {
      return state.songs.find((song) => song.id === state.editingId) || null
    },
    visibleCount() {
      return this.filteredSongs.length
    }
  },

  actions: {
    // ---------- list controls ----------
    setQuery(value) {
      this.query = value
    },
    setFilter(value) {
      this.filter = value
    },
    setSort(value) {
      this.sortBy = value
    },
    setViewMode(value) {
      this.viewMode = value
    },

    // ---------- selection ----------
    toggleSelect(id) {
      if (this.selectedIds.includes(id)) {
        this.selectedIds = this.selectedIds.filter((item) => item !== id)
      } else {
        this.selectedIds = [...this.selectedIds, id]
      }
    },
    isSelected(id) {
      return this.selectedIds.includes(id)
    },
    selectAllVisible() {
      const visibleIds = this.filteredSongs.map((song) => song.id)
      this.selectedIds = Array.from(new Set([...this.selectedIds, ...visibleIds]))
    },
    clearSelection() {
      this.selectedIds = []
    },
    toggleSelectAllVisible() {
      const visibleIds = this.filteredSongs.map((song) => song.id)
      const allSelected =
        visibleIds.length > 0 && visibleIds.every((id) => this.selectedIds.includes(id))
      if (allSelected) {
        this.selectedIds = this.selectedIds.filter((id) => !visibleIds.includes(id))
      } else {
        this.selectedIds = Array.from(new Set([...this.selectedIds, ...visibleIds]))
      }
    },

    // ---------- create / update ----------
    openCreateForm() {
      this.editingId = null
      this.formOpen = true
    },
    openEditForm(id) {
      this.editingId = id
      this.formOpen = true
    },
    closeForm() {
      this.formOpen = false
      this.editingId = null
    },
    saveSong(payload) {
      if (this.editingId) {
        const target = this.songs.find((song) => song.id === this.editingId)
        if (target) {
          Object.assign(target, payload)
          this.notify(`已更新《${target.title}》`)
        }
      } else {
        const song = {
          id: `song-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
          createdAt: Date.now(),
          favorite: false,
          rating: 3,
          album: '',
          genre: '',
          ...payload
        }
        this.songs.unshift(song)
        this.notify(`已添加《${song.title}》`)
      }
      this.closeForm()
    },
    toggleFavorite(id) {
      const song = this.songs.find((item) => item.id === id)
      if (!song) return
      song.favorite = !song.favorite
      this.notify(song.favorite ? `已收藏《${song.title}》` : `已取消收藏《${song.title}》`)
    },
    setRating(id, value) {
      const song = this.songs.find((item) => item.id === id)
      if (!song) return
      song.rating = value
      this.notify(`《${song.title}》评分为 ${value} 星`)
    },

    // ---------- delete ----------
    askDelete(ids, title) {
      const list = Array.isArray(ids) ? ids : [ids]
      if (!list.length) return
      this.confirm = {
        ids: list,
        title,
        message:
          list.length > 1
            ? `确定要删除选中的 ${list.length} 首歌曲吗？删除后无法恢复。`
            : `确定要删除《${this.songs.find((song) => song.id === list[0])?.title || '该歌曲'}》吗？删除后无法恢复。`
      }
    },
    askDeleteSelected() {
      if (!this.selectedIds.length) return
      this.askDelete(this.selectedIds, '批量删除')
    },
    confirmDelete() {
      if (!this.confirm) return
      const ids = this.confirm.ids
      const removed = this.songs.filter((song) => ids.includes(song.id))
      this.songs = this.songs.filter((song) => !ids.includes(song.id))
      this.selectedIds = this.selectedIds.filter((id) => !ids.includes(id))
      this.confirm = null
      this.notify(removed.length > 1 ? `已删除 ${removed.length} 首歌曲` : `已删除《${removed[0]?.title || ''}》`)
    },
    cancelConfirm() {
      this.confirm = null
    },

    // ---------- helpers ----------
    notify(message) {
      this.toast = message
      if (this._toastTimer) clearTimeout(this._toastTimer)
      this._toastTimer = setTimeout(() => {
        this.toast = null
      }, 2200)
    },
    resetToSeed() {
      this.songs = seedSongs()
      this.selectedIds = []
      this.notify('已恢复示例歌单')
    }
  }
})
