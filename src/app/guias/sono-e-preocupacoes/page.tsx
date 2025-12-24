import Link from 'next/link'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

export const metadata = {
  title: 'Sono e preocupações — Guia gentil',
  description:
    'Sugestões suaves para quando a mente não desacelera na hora de dormir. Linguagem humana e sem receitas rígidas.',
}

export default function SonoEPreocupacoesPage() {
  return (
    <main className="bg-sand-50">
      <Container className="py-16 sm:py-24">
        <div className="mb-6">
          <Link href="/" className="text-ink-600 hover:text-ink-800">← Voltar</Link>
        </div>

        <OrnamentedSectionTitle
          title="Sono e preocupações"
          subtitle="Quando a mente fica acelerada, pequenos gestos podem ajudar a criar terreno de descanso."
        />

        <section className="max-w-3xl mx-auto">
          <div className="card">
            <p className="text-ink-800 leading-relaxed">
              Noite difícil não é sinal de fracasso. Às vezes é só muito para um dia só. Podemos experimentar alternativas gentis,
              sem cobrança.
            </p>
          </div>
        </section>

        <section className="mt-8 max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">1) Ritual simples</h3>
            <p className="text-ink-700 mt-2">
              Luz mais baixa, água morna no rosto, respiração mais longa. Um pequeno roteiro repetido sinaliza descanso para o corpo.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">2) Caderno de descarrego</h3>
            <p className="text-ink-700 mt-2">
              Liste 3 coisas que podem esperar até amanhã. Não precisa resolver. É só colocar fora da cabeça por agora.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">3) Decidir não decidir</h3>
            <p className="text-ink-700 mt-2">
              Diga em voz baixa: "Amanhã eu vejo isso". Permita que sua atenção retorne ao corpo e ao quarto.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">4) Acolher a vigília</h3>
            <p className="text-ink-700 mt-2">
              Se o sono não vem, deite com apoio extra e respiração suave. Às vezes, descansar já é suficiente por agora.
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
