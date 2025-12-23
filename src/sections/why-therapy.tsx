'use client'
import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { Stagger, itemVariant } from '@/components/animated'
import { Card } from '@/components/card'
import { motion } from 'framer-motion'

export function WhyTherapy() {
  const cards = [
    { title: 'Espaço de acolhimento', text: 'Um lugar seguro para falar sobre o que sente, com respeito e presença.' },
    { title: 'Clareza emocional', text: 'Compreender padrões, nomear emoções e construir caminhos possíveis.' },
    { title: 'Cuidado contínuo', text: 'Processo no seu tempo, com consistência e ética profissional.' },
    { title: 'Autoconhecimento', text: 'Fortalecer a relação consigo e ampliar a percepção de si.' },
  ]
  return (
    <section aria-labelledby="porque-terapia">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Por que fazer terapia" subtitle="Cuidar do que sente é construir uma vida com mais presença e gentileza." />
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c) => (
            <Card key={c.title}>
              <motion.h3 variants={itemVariant} className="font-display text-xl text-ink-900">{c.title}</motion.h3>
              <motion.p variants={itemVariant} className="mt-2 text-ink-700">{c.text}</motion.p>
            </Card>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
