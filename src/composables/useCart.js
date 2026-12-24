import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'tienda-whatsapp-cart'

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const items = ref(loadCart())

watch(
  items,
  (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  },
  { deep: true }
)

export function useCart() {
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  function addItem(product) {
    const existing = items.value.find(i => i.id === product.id)
    if (existing) {
      existing.quantity += 1
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      })
    }
  }

  function removeItem(id) {
    items.value = items.value.filter(i => i.id !== id)
  }

  function updateQuantity(id, quantity) {
    const item = items.value.find(i => i.id === id)
    if (!item) return
    if (!quantity || quantity < 1) {
      removeItem(id)
    } else {
      item.quantity = quantity
    }
  }

  function clearCart() {
    items.value = []
  }

  return { items, total, addItem, removeItem, updateQuantity, clearCart }
}