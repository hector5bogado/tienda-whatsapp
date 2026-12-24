<script setup>
import { formatPrice } from '../utils/format.js'

defineProps({
  product: { type: Object, required: true },
})
defineEmits(['add'])
</script>

<template>
  <article class="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col">
    <img :src="product.image" :alt="product.name" class="w-full h-40 object-cover" />
    <div class="p-3 flex flex-col gap-1 flex-1">
      <span class="text-xs uppercase text-stone-500">{{ product.category }}</span>
      <h2 class="font-semibold">{{ product.name }}</h2>
      <p class="text-sm text-stone-600 flex-1">{{ product.description }}</p>
      <div class="flex items-center justify-between mt-2">
        <span class="font-bold">{{ formatPrice(product.price) }}</span>
        <button
          class="bg-green-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-green-700"
          @click="$emit('add', product)"
        >
          Agregar
        </button>
      </div>
    </div>
  </article>
</template>