<script setup>
import { computed } from 'vue'
import { usePlaylistStore, formatDuration } from '../stores/playlist'
import RatingStars from './RatingStars.vue'

const props = defineProps({
  song: { type: Object, required: true }
})

const store = usePlaylistStore()

const selected = computed(() => store.isSelected(props.song.id))

// Deterministic gradient cover generated from the song title, so every card has
// a stable colour without shipping any image assets.
const coverStyle = computed(() => {
  const hash = [...props.song.title].reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const hue = hash % 360
  return {
    background: `linear-gradient(135deg, hsl(${hue} 76% 58%), hsl(${(hue + 52) % 360} 70% 40%))`
  }
})

function updateRating(value) {
  store.setRating(props.song.id, value)
}
</script>

<template>
  <article class="card" :class="{ 'is-selected': selected }">
    <label class="card__check" :title="selected ? '取消选择' : '选择该歌曲'">
      <input
        type="checkbox"
        :checked="selected"
        :aria-label="`选择 ${song.title}`"
        @change="store.toggleSelect(song.id)"
      />
    </label>

    <div class="card__cover" :style="coverStyle">
      <span class="card__note">♪</span>
      <button
        type="button"
        class="card__fav"
        :class="{ 'is-on': song.favorite }"
        :title="song.favorite ? '取消收藏' : '收藏'"
        @click="store.toggleFavorite(song.id)"
      >
        ♥
      </button>
      <span class="card__duration">{{ formatDuration(song.duration) }}</span>
    </div>

    <div class="card__body">
      <h3 class="card__title" :title="song.title">{{ song.title }}</h3>
      <p class="card__meta">{{ song.artist }} · {{ song.album || '未知专辑' }}</p>

      <div class="card__footer">
        <RatingStars :model-value="song.rating" @update:model-value="updateRating" />
        <div class="card__actions">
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
        </div>
      </div>

      <span v-if="song.genre" class="tag">{{ song.genre }}</span>
    </div>
  </article>
</template>
