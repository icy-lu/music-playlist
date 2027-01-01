<script setup>
import { usePlaylistStore } from '../stores/playlist'

const store = usePlaylistStore()
</script>

<template>
  <div v-if="store.confirm" class="overlay" @click.self="store.cancelConfirm()">
    <div class="dialog" role="alertdialog" aria-modal="true">
      <h2>{{ store.confirm.title }}</h2>
      <p>{{ store.confirm.message }}</p>
      <div class="dialog__actions">
        <button type="button" class="btn" @click="store.cancelConfirm()">取消</button>
        <button type="button" class="btn btn--danger" @click="store.confirmDelete()">确认删除</button>
      </div>
    </div>
  </div>
</template>
