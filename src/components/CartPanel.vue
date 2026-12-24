<script setup>
import { ref } from 'vue'
import { formatPrice } from '../utils/format.js'
import { buildWhatsAppUrl } from '../utils/whatsapp.js'

const props = defineProps({
  items: { type: Array, required: true },
  total: { type: Number, required: true },
})
const emit = defineEmits(['remove', 'update-quantity', 'cleared'])

const name = ref('')
const type = ref('retiro')
const address = ref('')
const error = ref('')

function submit() {
  error.value = ''
  if (props.items.length === 0) {
    error.value = 'El carrito está vacío.'
    return
  }
  if (!name.value.trim()) {
    error.value = 'Ingresá tu nombre.'
    return
  }
  if (type.value === 'delivery' && !address.value.trim()) {
    error.value = 'Ingresá una dirección para el delivery.'
    return
  }
  const url = buildWhatsAppUrl({
    items: props.items,
    total: props.total,
    customer: { name: name.value.trim(), type: type.value, address: address.value.trim() },
  })
  window.open(url, '_blank')
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-4">
    <h2 class="font-bold text-lg">Tu carrito</h2>

    <p v-if="items.length === 0" class="text-stone-500 text-sm">Todavía no agregaste productos.</p>

    <ul v-else class="flex flex-col gap-3">
      <li v-for="item in items" :key="item.id" class="flex items-center justify-between gap-2 text-sm">
        <div class="flex-1">
          <p class="font-medium">{{ item.name }}</p>
          <p class="text-stone-500">{{ formatPrice(item.price) }}</p>
        </div>
        <input
          type="number"
          min="1"
          :value="item.quantity"
          class="w-16 border border-stone-300 rounded px-2 py-1"
          @change="emit('update-quantity', item.id, Number($event.target.value))"
        />
        <button class="text-red-600 hover:underline" @click="emit('remove', item.id)">Quitar</button>
      </li>
    </ul>

    <p class="font-bold">Total: {{ formatPrice(total) }}</p>

    <form class="flex flex-col gap-3" @submit.prevent="submit">
      <input v-model="name" placeholder="Nombre" class="border border-stone-300 rounded-lg px-3 py-2" />
      <select v-model="type" class="border border-stone-300 rounded-lg px-3 py-2 bg-white">
        <option value="retiro">Retiro en local</option>
        <option value="delivery">Delivery</option>
      </select>
      <input
        v-if="type === 'delivery'"
        v-model="address"
        placeholder="Dirección"
        class="border border-stone-300 rounded-lg px-3 py-2"
      />
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button type="submit" class="bg-green-600 text-white rounded-lg py-2 font-semibold hover:bg-green-700">
        Pedir por WhatsApp
      </button>
    </form>
  </div>
</template>