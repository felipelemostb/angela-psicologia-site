import Link from 'next/link'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

export const metadata = {
  title: 'Respiração suave — Guia de presença',
  description:
    'Um guia breve e acolhedor para regular o ritmo, com respiração suave e atenção gentil ao corpo.',
}

export default function RespiracaoSuavePage() {
  return (
    <main className="bg-sand-50">
      <Container className="py-16 sm:py-24">
        <div className="mb-6">
          <Link href="/" className="text-ink-600 hover:text-ink-800">← Voltar</Link>
        </div>

        <OrnamentedSectionTitle
          title="Respiração suave"
          subtitle="Pequenas pausas para reencontrar seu ritmo, com cuidado e sem pressa."
        />

        <section className="max-w-3xl mx-auto">
          <div className="card">
            <p className="text-ink-800 leading-relaxed">
              Respirar não resolve tudo, mas pode abrir espaço para escolha. A ideia aqui é um convite, não uma regra. Faça no seu
              tempo, do seu jeito.
            </p>
          </div>
        </section>

        <section className="mt-8 max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">1) 4-2-6, do seu jeito</h3>
            <p className="text-ink-700 mt-2">
              Inspire contando até 4, segure levemente por 2, e solte em 6. Se preferir, reduza para 3-1-4. Observe ombros
              e mandíbula, como podem amolecer.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">2) Nomeando apoios</h3>
            <p className="text-ink-700 mt-2">
              Traga a atenção para 3 pontos de apoio do corpo agora. Diga mentalmente: "aqui está". Permita uma respiração mais longa.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">3) Olhar o entorno</h3>
            <p className="text-ink-700 mt-2">
              Olhe ao redor e descreva, em silêncio, 5 coisas que vê. Não precisa ser bonito ou correto. Apenas notar já ajuda.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">4) Repouso breve</h3>
            <p className="text-ink-700 mt-2">
              De olhos abertos ou fechados, repouse por 30–60s ao final. Observe se há 1% a mais de espaço por dentro.
            </p>
          </div>
        </section>

        <section className="mt-10 max-w-3xl mx-auto">
          <div className="card">
            <div className="space-y-3">
              <p className="text-ink-800">
                Se fizer sentido para você, a terapia pode ser um espaço de cuidado, escuta e construção de caminhos mais leves.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#contato" className="btn btn-primary">Agendar um horário</a>
                <Link className="btn btn-ghost" href="/">Quero pensar com calma</Link>
              </div>
              <p className="text-xs text-ink-600">
                Este conteúdo é um convite à reflexão e não substitui acompanhamento psicológico.
              </p>
            </div>
          </div>
        </section>
      </Container>
    </main>
  )
}
