'use client'

import Link from 'next/link'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

export function GuidesSection() {
  const items = [
    {
      href: '/guias/respiracao-suave',
      title: 'Respiração suave',
      desc: 'Pequenas pausas para reencontrar o ritmo, com atenção gentil ao corpo.',
    },
    {
      href: '/guias/sono-e-preocupacoes',
      title: 'Sono e preocupações',
      desc: 'Quando a mente acelera, criar terreno para o descanso com gestos simples.',
    },
    {
      href: '/guias/culpa-ao-descansar',
      title: 'Culpa ao descansar',
      desc: 'Um olhar cuidadoso para a culpa ao pausar — e caminhos possíveis com leveza.',
    },
  ]

  return (
    <section id="guias" className="bg-sand-50" aria-labelledby="guias-title">
      <Container className="py-16 sm:py-24">
        <OrnamentedSectionTitle title="Guias de cuidado" subtitle="Conteúdos breves, humanos e sem rótulos." />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((g) => (
            <article key={g.href} className="card flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl text-ink-900">{g.title}</h3>
                <p className="text-ink-700 mt-2">{g.desc}</p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link href={g.href} className="btn btn-primary">Ler guia</Link>
                <Link href="/guias" className="btn btn-ghost">Ver todos</Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
