import { WHATSAPP_NUMBER } from '../data/site'

export function waLink(text = 'Hi Vacatio') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
