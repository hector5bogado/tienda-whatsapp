<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, default: '' },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <select
    :value="modelValue"
    class="border border-stone-300 rounded-lg px-3 py-2 bg-white"
    @change="$emit('update:modelValue', $event.target.value)"
  >
    <option value="">Todas las categorías</option>
    <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
  </select>
</template>