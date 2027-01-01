<script setup>
import { computed } from 'vue'
import { usePlaylistStore, formatDuration } from '../stores/playlist'
import RatingStars from './RatingStars.vue'

const props = defineProps({
  song: { type: Object, required: true },
  index: { type: Number, default: 0 }
})

const store = usePlaylistStore()

const selected = computed(() => store.isSelected(props.song.id))

const coverStyle = computed(() => {
  const hash = [...props.song.title].reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const hue = hash % 360
  return {
    background: `linear-gradient(135deg, hsl(${hue} 76% 58%), hsl(${(hue + 52) % 360} 70% 40%))`
  }
})
</script>

<template>
  <div class="row" :class="{ 'is-selected': selected }">
    <span class="row__check">
      <input
        type="checkbox"
        :checked="selected"
        :aria-label="`选择 ${song.title}`"
        @change="store.toggleSelect(song.id)"
      />
    </span>

    <span class="row__index">{{ String(index + 1).padStart(2, '0') }}</span>

    <span class="row__cover" :style="coverStyle">♪</span>

    <span class="row__main">
      <strong :title="song.title">{{ song.title }}</strong>
      <span>{{ song.artist }}</span>
    </span>

    <span class="row__album" :title="song.album">{{ song.album || '未知专辑' }}</span>
    <span class="row__duration">{{ formatDuration(song.duration) }}</span>

    <RatingStars :model-value="song.rating" @update:model-value="store.setRating(song.id, $event)" />

    <span class="row__actions">
      <button
        type="button"
        class="icon-btn"
        :class="{ 'is-on': song.favorite }"
        :title="song.favorite ? '取消收藏' : '收藏'"
        @click="store.toggleFavorite(song.id)"
      >
        ♥
      </button>
      <button type="button" class="icon-btn" title="编辑歌曲" @click="store.openEditForm(song.id)">
        ✎
      </button>
      <button
        type="button"
        class="icon-btn icon-btn--danger"
        title="删除歌曲"
        @click="store.askDelete(song.id)"
      >
        🗑
      </button>
    </span>
  </div>
</template>
