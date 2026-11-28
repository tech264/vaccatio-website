import { WHATSAPP_NUMBER } from '../data/site'

export function waLink(text = 'Hi Vaccatio') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
