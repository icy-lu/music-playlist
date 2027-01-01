<script setup>
import { computed, onMounted, reactive } from 'vue'
import { usePlaylistStore, formatDuration, toSeconds } from '../stores/playlist'
import RatingStars from './RatingStars.vue'

const store = usePlaylistStore()

const isEdit = computed(() => Boolean(store.editingId))

const form = reactive({
  title: '',
  artist: '',
  album: '',
  durationText: '3:30',
  rating: 3,
  favorite: false,
  genre: ''
})

const error = reactive({ message: '' })

function fillForm() {
  const target = store.editingSong
  if (target) {
    Object.assign(form, {
      title: target.title,
      artist: target.artist,
      album: target.album || '',
      durationText: formatDuration(target.duration),
      rating: target.rating,
      favorite: target.favorite,
      genre: target.genre || ''
    })
  } else {
    Object.assign(form, {
      title: '',
      artist: '',
      album: '',
      durationText: '3:30',
      rating: 3,
      favorite: false,
      genre: ''
    })
  }
  error.message = ''
}

onMounted(fillForm)

function submit() {
  if (!form.title.trim()) {
    error.message = '请填写歌曲名称'
    return
  }
  if (!form.artist.trim()) {
    error.message = '请填写歌手名称'
    return
  }
  const duration = toSeconds(form.durationText)
  if (!duration) {
    error.message = '时长格式应为「分:秒」，例如 3:45'
    return
  }

  store.saveSong({
    title: form.title.trim(),
    artist: form.artist.trim(),
    album: form.album.trim(),
    duration,
    rating: form.rating,
    favorite: form.favorite,
    genre: form.genre.trim()
  })
}
</script>

<template>
  <div class="overlay" @click.self="store.closeForm()">
    <div class="modal" role="dialog" aria-modal="true" aria-label="歌曲信息">
      <div class="modal__head">
        <h2>{{ isEdit ? '编辑歌曲信息' : '添加新歌曲' }}</h2>
        <button type="button" class="icon-btn" title="关闭" @click="store.closeForm()">✕</button>
      </div>

      <div class="modal__body">
        <label class="field">
          <span>歌曲名称</span>
          <input v-model="form.title" type="text" placeholder="例如：晴天" />
        </label>

        <div class="field-row">
          <label class="field">
            <span>歌手</span>
            <input v-model="form.artist" type="text" placeholder="例如：周杰伦" />
          </label>
          <label class="field">
            <span>专辑</span>
            <input v-model="form.album" type="text" placeholder="例如：叶惠美" />
          </label>
        </div>

        <div class="field-row">
          <label class="field">
            <span>时长（分:秒）</span>
            <input v-model="form.durationText" type="text" placeholder="3:45" />
          </label>
          <label class="field">
            <span>风格</span>
            <input v-model="form.genre" type="text" placeholder="例如：流行" />
          </label>
        </div>

        <div class="field">
          <span>评分</span>
          <RatingStars v-model="form.rating" size="lg" />
        </div>

        <label class="switch">
          <input v-model="form.favorite" type="checkbox" />
          标记为已收藏
        </label>

        <p v-if="error.message" class="form-error">{{ error.message }}</p>
      </div>

      <div class="modal__foot">
        <button type="button" class="btn" @click="store.closeForm()">取消</button>
        <button type="button" class="btn btn--primary" @click="submit">
          {{ isEdit ? '保存修改' : '添加歌曲' }}
        </button>
      </div>
    </div>
  </div>
</template>
