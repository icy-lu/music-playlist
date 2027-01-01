<script setup>
// Star rating widget. Clicking the same value again clears the rating to 0.
const props = defineProps({
  modelValue: { type: Number, default: 0 },
  readonly: { type: Boolean, default: false },
  size: { type: String, default: 'sm' }
})

const emit = defineEmits(['update:modelValue'])

function pick(value) {
  if (props.readonly) return
  emit('update:modelValue', value === props.modelValue ? 0 : value)
}
</script>

<template>
  <div class="stars" :class="`stars--${size}`" role="group" aria-label="歌曲评分">
    <button
      v-for="value in 5"
      :key="value"
      type="button"
      class="star"
      :class="{ 'is-on': value <= modelValue }"
      :disabled="readonly"
      :aria-label="`${value} 星`"
      @click.stop="pick(value)"
    >
      ★
    </button>
  </div>
</template>
