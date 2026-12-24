import { formatPrice } from './format.js'

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '595981000000'

export function buildWhatsAppMessage({ items, total, customer }) {
  const lines = ['*Nuevo pedido*', '']

  items.forEach(item => {
    lines.push(`- ${item.quantity} x ${item.name} (${formatPrice(item.price)})`)
  })

  lines.push('', `*Total:* ${formatPrice(total)}`, '')
  lines.push(`*Nombre:* ${customer.name}`)
  lines.push(`*Entrega:* ${customer.type === 'delivery' ? 'Delivery' : 'Retiro en local'}`)

  if (customer.type === 'delivery') {
    lines.push(`*Dirección:* ${customer.address}`)
  }

  return lines.join('\n')
}

export function buildWhatsAppUrl(order) {
  const text = encodeURIComponent(buildWhatsAppMessage(order))
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`
}