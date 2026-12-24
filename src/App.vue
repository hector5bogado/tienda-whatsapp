<script setup>
import { ref, computed } from 'vue'
import products from './data/products.json'
import ProductCard from './components/ProductCard.vue'
import ProductFilters from './components/ProductFilters.vue'
import CartPanel from './components/CartPanel.vue'
import { useCart } from './composables/useCart.js'

const search = ref('')
const category = ref('')

const categories = computed(() => [...new Set(products.map(p => p.category))])

const filteredProducts = computed(() => {
  const term = search.value.trim().toLowerCase()
  return products.filter(p => {
    const matchesName = p.name.toLowerCase().includes(term)
    const matchesCategory = !category.value || p.category === category.value
    return matchesName && matchesCategory
  })
})

const { items, total, addItem, removeItem, updateQuantity, clearCart } = useCart()
</script>

<template>
  <div class="min-h-screen">
    <header class="bg-white shadow-sm sticky top-0 z-10">
      <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <h1 class="text-xl font-bold">Tienda WhatsApp</h1>
        <input
          v-model="search"
          type="search"
          placeholder="Buscar productos..."
          class="w-full md:w-72 border border-stone-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
    </header>

    <main class="max-w-6xl mx-auto px-4 py-6 grid gap-6 md:grid-cols-[1fr_320px]">
      <section>
        <ProductFilters
          :categories="categories"
          v-model="category"
          class="mb-4"
        />

        <p
          v-if="filteredProducts.length === 0"
          class="text-stone-500 py-10 text-center"
        >
          No encontramos productos con esa búsqueda.
        </p>

        <div v-else class="grid gap-4 grid-cols-2 lg:grid-cols-3">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            @add="addItem"
          />
        </div>
      </section>

      <aside>
        <CartPanel
          :items="items"
          :total="total"
          @remove="removeItem"
          @update-quantity="updateQuantity"
          @cleared="clearCart"
        />
      </aside>
    </main>
  </div>
</template>