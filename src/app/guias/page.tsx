import Link from 'next/link'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

export const metadata = {
  title: 'Guias de cuidado — Psicologia',
  description:
    'Três guias breves e acolhedores para momentos do dia a dia: respirar, descansar e lidar com a culpa ao pausar.',
}

const guides = [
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

export default function GuidesIndexPage() {
  return (
    <main className="bg-sand-50">
      <Container className="py-16 sm:py-24">
        <div className="mb-6">
          <Link href="/" className="text-ink-600 hover:text-ink-800">← Voltar</Link>
        </div>

        <OrnamentedSectionTitle
          title="Guias de cuidado"
          subtitle="Conteúdos breves para momentos comuns — linguagem humana, sem rótulos e sem pressa."
        />

        <section className="grid gap-6 md:grid-cols-3">
          {guides.map((g) => (
            <article key={g.href} className="card flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl text-ink-900">{g.title}</h3>
                <p className="text-ink-700 mt-2">{g.desc}</p>
              </div>
              <div className="mt-4">
                <Link href={g.href} className="btn btn-primary">Ler guia</Link>
              </div>
            </article>
          ))}
        </section>

        <p className="text-xs text-ink-600 mt-8">
          Estes guias são convites à reflexão e não substituem acompanhamento psicológico.
        </p>
      </Container>
    </main>
  )
}
