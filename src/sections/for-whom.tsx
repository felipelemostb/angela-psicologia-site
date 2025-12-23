'use client'
import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { Stagger, itemVariant } from '@/components/animated'
import { motion } from 'framer-motion'

export function ForWhom() {
  const items = [
    'Ansiedade e inquietação constante',
    'Sobrecarga emocional e exaustão',
    'Dores em relacionamentos',
    'Lutos e transições',
    'Dificuldade em colocar limites',
    'Autoconhecimento e autonomia',
  ]
  return (
    <section aria-labelledby="para-quem" className="bg-sand-100/60">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Para quem é a terapia" subtitle="Para quem deseja um espaço de escuta cuidadosa e construção de sentido." />
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((t) => (
            <motion.div key={t} variants={itemVariant} className="card">
              <p className="text-ink-800">{t}</p>
            </motion.div>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
