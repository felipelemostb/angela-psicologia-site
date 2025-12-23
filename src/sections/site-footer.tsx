import { Container } from '@/components/container'

export function SiteFooter() {
  const phone = process.env.NEXT_PUBLIC_WPP_PHONE || '5500000000000'
  const href = `https://wa.me/${phone}`
  return (
    <footer className="mt-24 border-t border-sand-200 bg-white/70">
      <Container className="py-10">
        <div className="grid sm:grid-cols-2 gap-6 items-start">
          <div>
            <p className="font-display text-xl text-ink-900">Ângela Psicóloga</p>
            <p className="text-ink-700">CRP 12/15440</p>
            <p className="mt-2 text-ink-600 max-w-prose">Atendimento exclusivamente online mediante agendamento. Ética, sigilo e respeito como pilares do cuidado.</p>
          </div>
          <div className="sm:text-right">
            <ul className="space-y-1 text-ink-700">
              <li><a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">WhatsApp</a></li>
              <li><a href="mailto:angelamotapsicologa@gmail.com" className="underline underline-offset-2">angelamotapsicologa@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-sm text-ink-500 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
          <p>A prática clínica segue as diretrizes do Conselho Federal de Psicologia. Depoimentos são anônimos e respeitam o sigilo.</p>
          <p>&copy; {new Date().getFullYear()} Psicologia Clínica</p>
        </div>
      </Container>
    </footer>
  )
}
