'use client'
import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { Stagger, itemVariant } from '@/components/animated'
import { motion } from 'framer-motion'

export function Testimonials() {
  const items = [
    '“Me senti acolhida e respeitada em cada sessão.”',
    '“A terapia me ajudou a colocar em palavras o que eu sentia e a me ouvir com mais gentileza.”',
    '“Foi importante ter um espaço seguro para falar sem ser julgada.”',
  ]
  return (
    <section aria-labelledby="depoimentos">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Depoimentos" subtitle="Relatos anônimos e éticos sobre a experiência de cuidado." />
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.blockquote key={i} variants={itemVariant} className="card">
              <p className="text-ink-800">{t}</p>
              <footer className="mt-3 text-sm text-ink-600">— Pessoa atendida (anônimo)</footer>
            </motion.blockquote>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
