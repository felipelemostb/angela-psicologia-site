'use client'
import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { Stagger, itemVariant } from '@/components/animated'
import { motion } from 'framer-motion'

export function HowItWorks() {
  const steps = [
    { title: '1. Primeiro contato', text: 'Um breve alinhamento para entender sua necessidade e combinar um horário.' },
    { title: '2. Sessões', text: 'Encontros semanais de 50 minutos, exclusivamente online, no seu tempo.' },
    { title: '3. Sigilo e ética', text: 'Tudo o que compartilhamos é confidencial e tratado com respeito.' },
    { title: '4. Acompanhamento', text: 'Revisamos juntos o processo, ajustando o cuidado conforme sua necessidade.' },
  ]
  return (
    <section aria-labelledby="como-funciona">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Como funciona a terapia" subtitle="Clareza sobre o processo para que você se sinta mais seguro(a)." />
        <Stagger className="grid sm:grid-cols-2 gap-6">
          {steps.map((s) => (
            <motion.div key={s.title} variants={itemVariant} className="card">
              <h3 className="font-display text-xl text-ink-900">{s.title}</h3>
              <p className="mt-2 text-ink-700">{s.text}</p>
            </motion.div>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
