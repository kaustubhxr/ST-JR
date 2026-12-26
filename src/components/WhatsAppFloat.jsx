import { MessageCircle } from 'lucide-react'

const whatsappUrl = 'https://wa.me/917037272678?text=Hello%20ST.%20JR%20PUBLIC%20SCHOOL%2C%20I%20would%20like%20to%20know%20more.'

export default function WhatsAppFloat() {
  return (
    <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with ST. JR PUBLIC SCHOOL on WhatsApp">
      <MessageCircle size={25} strokeWidth={2.2} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  )
}
