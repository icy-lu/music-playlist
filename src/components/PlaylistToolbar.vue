<script setup>
import { computed } from 'vue'
import { usePlaylistStore } from '../stores/playlist'

const store = usePlaylistStore()

const filters = computed(() => [
  { value: 'all', label: `全部 ${store.totalCount}` },
  { value: 'favorite', label: `已收藏 ${store.favoriteCount}` },
  { value: 'unfavorite', label: `未收藏 ${store.totalCount - store.favoriteCount}` },
  { value: 'topRated', label: '4 星以上' }
])

const allVisibleSelected = computed(() => {
  const list = store.filteredSongs
  return list.length > 0 && list.every((song) => store.isSelected(song.id))
})
</script>

<template>
  <section class="toolbar">
    <div class="toolbar__row">
      <div class="chips">
        <button
          v-for="item in filters"
          :key="item.value"
          type="button"
          class="chip"
          :class="{ 'is-active': store.filter === item.value }"
          @click="store.setFilter(item.value)"
        >
          {{ item.label }}
        </button>
      </div>

      <div class="toolbar__right">
        <div class="segmented" role="tablist" aria-label="视图切换">
          <button
            type="button"
            class="segmented__btn"
            :class="{ 'is-active': store.viewMode === 'card' }"
            @click="store.setViewMode('card')"
          >
            卡片视图
          </button>
          <button
            type="button"
            class="segmented__btn"
            :class="{ 'is-active': store.viewMode === 'list' }"
            @click="store.setViewMode('list')"
          >
            列表视图
          </button>
        </div>

        <label class="select">
          <span>排序</span>
          <select :value="store.sortBy" @change="store.setSort($event.target.value)">
            <option value="default">默认顺序</option>
            <option value="title">歌名 A → Z</option>
            <option value="durationDesc">时长 长 → 短</option>
            <option value="ratingDesc">评分 高 → 低</option>
            <option value="recent">最近添加</option>
          </select>
        </label>

        <button type="button" class="btn btn--primary" @click="store.openCreateForm()">＋ 添加歌曲</button>
      </div>
    </div>

    <div v-if="store.selectedCount" class="bulk">
      <button type="button" class="btn btn--ghost" @click="store.toggleSelectAllVisible()">
        {{ allVisibleSelected ? '取消全选' : '全选当前' }}
      </button>
      <span>已选择 <strong>{{ store.selectedCount }}</strong> 首歌曲</span>
      <span class="bulk__spacer"></span>
      <button type="button" class="btn btn--danger" @click="store.askDeleteSelected()">删除所选</button>
      <button type="button" class="btn btn--ghost" @click="store.clearSelection()">取消选择</button>
    </div>
  </section>
</template>
