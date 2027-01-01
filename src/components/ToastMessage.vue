<script setup>
import { usePlaylistStore } from '../stores/playlist'

const store = usePlaylistStore()
</script>

<template>
  <div v-if="store.toast" class="toast" role="status">{{ store.toast }}</div>
</template>
