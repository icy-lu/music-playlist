<script setup>
import { usePlaylistStore } from '../stores/playlist'

const store = usePlaylistStore()
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <div class="brand">
        <span class="brand__mark">♪</span>
        <div class="brand__text">
          <h1>Melody</h1>
          <p>个人音乐歌单管理</p>
        </div>
      </div>

      <div class="search">
        <span class="search__icon">⌕</span>
        <input
          class="search__input"
          type="text"
          :value="store.query"
          placeholder="搜索歌曲名、歌手、专辑或风格…"
          @input="store.setQuery($event.target.value)"
        />
        <button
          v-if="store.query"
          type="button"
          class="search__clear"
          title="清空搜索"
          @click="store.setQuery('')"
        >
          ✕
        </button>
      </div>
    </div>
  </header>
</template>
