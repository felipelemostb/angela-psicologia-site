'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function WhatsAppFloat() {
  const phone = process.env.NEXT_PUBLIC_WPP_PHONE || '554888404766'
  const text = encodeURIComponent('Olá! Gostaria de saber mais sobre as sessões de terapia.')
  const href = `https://wa.me/${phone}?text=${text}`
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Link href={href} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="shadow-soft inline-flex items-center gap-2 rounded-full bg-olive-600 text-white px-4 py-3 hover:bg-olive-700">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M20.52 3.48A11.92 11.92 0 0 0 12.01 0C5.38 0 .01 5.37.01 12c0 2.11.55 4.17 1.6 5.99L0 24l6.19-1.62A11.93 11.93 0 0 0 12 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52ZM12 21.82c-1.87 0-3.69-.5-5.29-1.46l-.38-.23-3.68.96.98-3.59-.25-.37A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2s9.8 4.4 9.8 9.8-4.4 9.82-9.8 9.82Zm5.37-7.3c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.46-.89-.79-1.5-1.77-1.68-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.03 1-1.03 2.42 0 1.42 1.05 2.8 1.2 2.99.15.2 2.08 3.18 5.03 4.46.7.3 1.25.48 1.68.61.7.22 1.33.19 1.83.12.56-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Falar no WhatsApp</span>
      </Link>
    </motion.div>
  )
}
