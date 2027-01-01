import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles.css'
import { STORAGE_KEY } from './stores/playlist'

const pinia = createPinia()

// Global persistence plugin: every playlist mutation is written to localStorage.
// Only user data and view preferences are persisted, transient UI state is not.
pinia.use(({ store }) => {
  if (store.$id !== 'playlist') return
  store.$subscribe(
    (_mutation, state) => {
      const payload = {
        songs: state.songs,
        filter: state.filter,
        sortBy: state.sortBy,
        viewMode: state.viewMode
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      } catch (error) {
        console.warn('[playlist] failed to persist state', error)
      }
    },
    { detached: true }
  )
})

createApp(App).use(pinia).mount('#app')
