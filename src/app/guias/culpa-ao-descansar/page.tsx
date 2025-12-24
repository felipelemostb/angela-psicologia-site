import Link from 'next/link'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

export const metadata = {
  title: 'Culpa ao descansar — Guia gentil',
  description:
    'Um guia breve e acolhedor para quem sente culpa ao descansar. Exercícios suaves, linguagem humana e convite ao cuidado.',
}

export default function CulpaAoDescansarPage() {
  return (
    <main className="bg-sand-50">
      <Container className="py-16 sm:py-24">
        <div className="mb-6">
          <Link href="/" className="text-ink-600 hover:text-ink-800">← Voltar</Link>
        </div>

        <OrnamentedSectionTitle
          title="Culpa ao descansar"
          subtitle="Um pequeno guia para respirar, acolher o que sente e construir espaços de pausa com mais gentileza."
        />

        {/* Introdução */}
        <section className="max-w-3xl mx-auto">
          <div className="card">
            <p className="text-ink-800 leading-relaxed">
              Descansar não é desistir nem fazer menos do que deveria. É um cuidado possível, que ajuda a seguir. Se a culpa
              aparece quando você tenta parar, vale tratá-la como um sinal de algo importante — não como um erro seu.
            </p>
          </div>
        </section>

        {/* Exercícios gentis */}
        <section className="mt-8 max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">1) Pausa de um minuto</h3>
            <p className="text-ink-700 mt-2">
              Observe os pontos de apoio do corpo (cadeira, chão, encosto). Solte os ombros, a mandíbula. Três respirações mais
              longas que o habitual. Ao final, apenas note: "é suficiente por agora".
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">2) Reenquadrando a culpa</h3>
            <p className="text-ink-700 mt-2">
              Escreva uma frase curta começando por "Eu me permito...". Ex.: "Eu me permito fazer uma pausa de 10 minutos sem me
              explicar". Leia em voz baixa. Veja como fica no corpo.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">3) O mínimo possível</h3>
            <p className="text-ink-700 mt-2">
              Se o descanso completo não couber hoje, qual é o mínimo que cabe? Água, alongar, olhar pela janela, cinco minutos sem
              telas. Um pequeno gesto já conta.
            </p>
          </div>
          <div className="card">
            <h3 className="font-display text-xl text-ink-900">4) Limites com gentileza</h3>
            <p className="text-ink-700 mt-2">
              Experimente uma frase simples que te proteja: "Agora não consigo, posso te dar um retorno depois?". Objetiva, humana,
              possível.
            </p>
          </div>
        </section>

        {/* Encaminhamento suave */}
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
