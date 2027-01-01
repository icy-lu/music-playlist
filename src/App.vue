<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { usePlaylistStore, formatTotalDuration } from './stores/playlist'
import AppHeader from './components/AppHeader.vue'
import PlaylistToolbar from './components/PlaylistToolbar.vue'
import SongCard from './components/SongCard.vue'
import SongRow from './components/SongRow.vue'
import SongFormModal from './components/SongFormModal.vue'
import ConfirmDialog from './components/ConfirmDialog.vue'
import ToastMessage from './components/ToastMessage.vue'

const store = usePlaylistStore()

const visibleSongs = computed(() => store.filteredSongs)
const hasSongs = computed(() => store.totalCount > 0)

// Escape closes whichever layer is currently open.
function handleKeydown(event) {
  if (event.key !== 'Escape') return
  if (store.confirm) {
    store.cancelConfirm()
  } else if (store.formOpen) {
    store.closeForm()
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <AppHeader />

  <main class="app-shell">
    <section class="hero">
      <h2 class="hero__title">我的音乐歌单</h2>
      <p class="hero__subtitle">
        用 Vue 3 + Pinia 管理你收藏的每一首歌，数据保存在浏览器本地，刷新后依然保留。
      </p>

      <div class="stats">
        <div class="stat">
          <span class="stat__label">歌曲总数</span>
          <span class="stat__value">{{ store.totalCount }} <small>首</small></span>
        </div>
        <div class="stat">
          <span class="stat__label">已收藏</span>
          <span class="stat__value">{{ store.favoriteCount }} <small>首</small></span>
        </div>
        <div class="stat">
          <span class="stat__label">总时长</span>
          <span class="stat__value">{{ formatTotalDuration(store.totalDuration) }}</span>
        </div>
        <div class="stat">
          <span class="stat__label">平均评分</span>
          <span class="stat__value">{{ store.averageRating }} <small>星</small></span>
        </div>
      </div>
    </section>

    <PlaylistToolbar />

    <template v-if="visibleSongs.length">
      <div v-if="store.viewMode === 'card'" class="grid">
        <SongCard v-for="song in visibleSongs" :key="song.id" :song="song" />
      </div>

      <div v-else class="list">
        <div class="list__head">
          <span>选择</span>
          <span>#</span>
          <span>封面</span>
          <span>歌曲 / 歌手</span>
          <span>专辑</span>
          <span>时长</span>
          <span>评分</span>
          <span>操作</span>
        </div>
        <SongRow
          v-for="(song, index) in visibleSongs"
          :key="song.id"
          :song="song"
          :index="index"
        />
      </div>
    </template>

    <div v-else class="empty">
      <div class="empty__icon">🎧</div>
      <h3>{{ hasSongs ? '没有匹配的歌曲' : '歌单还是空的' }}</h3>
      <p>
        {{
          hasSongs
            ? '换个关键词，或者切换到「全部」看看整个歌单。'
            : '添加第一首歌，开始整理你的私人歌单吧。'
        }}
      </p>
      <button v-if="hasSongs" type="button" class="btn" @click="store.setQuery(''); store.setFilter('all')">
        查看全部歌曲
      </button>
      <button v-else type="button" class="btn btn--primary" @click="store.openCreateForm()">
        ＋ 添加歌曲
      </button>
    </div>

    <footer class="footer">
      <span>共 {{ store.totalCount }} 首歌曲 · 当前显示 {{ visibleSongs.length }} 首 · 数据保存在本机浏览器</span>
      <button type="button" @click="store.resetToSeed()">恢复示例歌单</button>
    </footer>
  </main>

  <SongFormModal v-if="store.formOpen" />
  <ConfirmDialog />
  <ToastMessage />
</template>
