'use client'
import { Container } from '@/components/container'
import { CalendlyMock } from '@/lib/calendly-mock'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import logoPng from '../assets/logo/logo-png.png'
export function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-mist-100/60 to-transparent" />
      <Container className="py-20 sm:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl leading-tight"
            >
              Cuidar da saúde emocional também é um ato de coragem.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.05 }}
              className="mt-4 text-lg text-ink-700 max-w-xl"
            >
              Um espaço seguro, ético e acolhedor para falar sobre o que sente no seu tempo. Sem julgamentos, com presença e cuidado.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <CalendlyMock triggerText="Agendar sessão" />
              <Link href="#contato" className="btn btn-ghost">Falar comigo no WhatsApp</Link>
            </motion.div>
          </div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              className="aspect-[4/3] rounded-3xl bg-white/80 backdrop-blur shadow-soft border border-ink-100"
            >
              <div className="h-full w-full flex items-center justify-center p-6">
                <Image src={logoPng} alt="Logo Ângela" className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg" priority />
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </header>
  )
}
