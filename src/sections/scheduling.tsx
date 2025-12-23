'use client'
import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { CalendlyMock } from '@/lib/calendly-mock'

export function Scheduling() {
  const phone = process.env.NEXT_PUBLIC_WPP_PHONE || '554888404766'
  const href = `https://wa.me/${phone}`
  return (
    <section id="contato" aria-labelledby="agendamento" className="bg-mist-50">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Agendamento" subtitle="Se sentir que é o momento, será um cuidado te receber." />
        <div className="flex flex-col items-center gap-4">
          <p className="text-ink-700 text-center max-w-2xl">O primeiro contato pode ser desafiador. Podemos conversar brevemente para entender sua necessidade e combinar um horário que faça sentido para você.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <CalendlyMock triggerText="Agendar sessão" />
            <a className="btn btn-ghost" href={href} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">Falar no WhatsApp</a>
          </div>
        </div>
      </Container>
    </section>
  )
}
