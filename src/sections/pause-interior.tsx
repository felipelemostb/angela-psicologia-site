'use client'

import { useMemo, useState } from 'react'
import { Container } from '@/components/container'
import { OrnamentedSectionTitle } from '@/components/ornamented-section-title'

// Tipos
type Choice = 'raramente' | 'as_vezes' | 'frequentemente'

type Question = {
  id: string
  text: string
  block: 'A' | 'B' | 'C'
}

const QUESTIONS: Question[] = [
  // Bloco A — Emoções no dia a dia
  { id: 'a1', text: 'Tenho me sentido emocionalmente sobrecarregado(a).', block: 'A' },
  { id: 'a2', text: 'Tenho dificuldade de relaxar ou desligar.', block: 'A' },
  { id: 'a3', text: 'Sinto que estou sempre no limite.', block: 'A' },
  { id: 'a4', text: 'Tenho perdido o prazer em coisas simples.', block: 'A' },
  // Bloco B — Relação comigo mesmo(a)
  { id: 'b1', text: 'Me cobro mais do que gostaria.', block: 'B' },
  { id: 'b2', text: 'Tenho dificuldade de perceber meus próprios limites.', block: 'B' },
  { id: 'b3', text: 'Me sinto culpado(a) quando descanso.', block: 'B' },
  { id: 'b4', text: 'Evito falar sobre o que sinto.', block: 'B' },
  // Bloco C — Vida prática e relações
  { id: 'c1', text: 'Tenho dificuldade de dizer “não”.', block: 'C' },
  { id: 'c2', text: 'Levo preocupações para a cama.', block: 'C' },
  { id: 'c3', text: 'Sinto que cuido mais dos outros do que de mim.', block: 'C' },
  { id: 'c4', text: 'Me sinto incompreendido(a) com frequência.', block: 'C' },
]

function scoreOf(choice: Choice): number {
  if (choice === 'raramente') return 0
  if (choice === 'as_vezes') return 1
  return 2 // frequentemente
}

function classify(total: number) {
  // Faixas internas (não exibidas). 12 perguntas, máx 24.
  if (total <= 6) return 'baixa' as const
  if (total <= 16) return 'atencao' as const
  return 'sobrecarga' as const
}

export function PauseInterior() {
  const [started, setStarted] = useState(false)
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, Choice>>({})
  const [loading, setLoading] = useState(false)

  const total = QUESTIONS.length
  const current = QUESTIONS[idx]
  const progress = Math.round(((idx) / total) * 100)

  const result = useMemo(() => {
    const sum = Object.entries(answers).reduce((acc, [, v]) => acc + scoreOf(v), 0)
    const band = classify(sum)
    return { sum, band }
  }, [answers])

  const finished = started && idx >= total

  function choose(c: Choice) {
    if (!current) return
    const next = { ...answers, [current.id]: c }
    setAnswers(next)
    // micro-delay para feedback
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setIdx((i) => i + 1)
    }, 160)
  }

  function restart() {
    setStarted(false)
    setIdx(0)
    setAnswers({})
  }

  return (
    <section id="pausa-interior" aria-labelledby="pausa-interior-title" className="bg-sand-50">
      <Container className="py-16 sm:py-24">
        <OrnamentedSectionTitle title="Pausa Interior" subtitle="Um momento breve para você se escutar com mais carinho." />

        {/* Intro */}
        {!started && (
          <div className="max-w-3xl mx-auto">
            <div className="card text-center">
              <div className="space-y-3">
                <p className="text-ink-700">Leva menos de 2 minutos.</p>
                <button className="btn btn-primary" onClick={() => setStarted(true)}>
                  Começar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Questionnaire */}
        {started && !finished && (
          <div className="max-w-3xl mx-auto">
            {/* Progress */}
            <div className="mb-4">
              <div className="h-2 rounded-full bg-ink-100 overflow-hidden">
                <div
                  className="h-full bg-olive-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="sr-only">Progresso: {progress}%</p>
            </div>

            <div className={`card transition-opacity duration-200 ${loading ? 'opacity-60' : 'opacity-100'}`}>
              <div className="space-y-4">
                <p className="text-ink-900 text-lg">
                  {current?.text}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button className="btn btn-ghost" onClick={() => choose('raramente')}>Raramente</button>
                  <button className="btn btn-ghost" onClick={() => choose('as_vezes')}>Às vezes</button>
                  <button className="btn btn-primary" onClick={() => choose('frequentemente')}>Frequentemente</button>
                </div>
              </div>
            </div>

            <div className="mt-3 text-center">
              <button className="btn btn-ghost" onClick={restart}>Recomeçar</button>
            </div>
          </div>
        )}

        {/* Result */}
        {finished && (
          <div className="max-w-3xl mx-auto">
            <div className="card">
              {result.band === 'baixa' && (
                <div className="space-y-3">
                  <h3 className="font-display text-xl text-ink-900">Obrigada por fazer essa pausa.</h3>
                  <p className="text-ink-700">
                    Parece que você vem encontrando meios de cuidar de si no dia a dia. Que bom poder reconhecer isso. Às vezes,
                    pequenos ajustes e momentos de presença já fazem diferença. Sempre que sentir, você pode voltar a este check-in
                    como um lembrete de cuidado.
                  </p>
                </div>
              )}

              {result.band === 'atencao' && (
                <div className="space-y-3">
                  <h3 className="font-display text-xl text-ink-900">Você não está só.</h3>
                  <p className="text-ink-700">
                    Pode ser que as demandas estejam pedindo mais de você do que gostaria. É compreensível. Com gentileza, vale
                    observar seus limites e acolher o que sente, sem pressa e sem cobranças. Você merece um espaço onde possa
                    respirar e organizar tudo isso no seu tempo.
                  </p>
                </div>
              )}

              {result.band === 'sobrecarga' && (
                <div className="space-y-3">
                  <h3 className="font-display text-xl text-ink-900">Respira com carinho.</h3>
                  <p className="text-ink-700">
                    Pode estar sendo pesado carregar tantas coisas. Se algo doeu enquanto respondeu, acolha isso como um sinal de
                    cuidado — não como obrigação. Há caminhos mais leves, construídos passo a passo, com presença e apoio.
                  </p>
                </div>
              )}

              {/* Encaminhamento */}
              <div className="mt-6 space-y-3">
                <p className="text-ink-800">
                  Se fizer sentido para você, a terapia pode ser um espaço de cuidado, escuta e construção de caminhos mais leves.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#contato" className="btn btn-primary">Agendar um horário</a>
                  <button className="btn btn-ghost" onClick={restart}>Quero pensar com calma</button>
                </div>
              </div>

              {/* Nota ética */}
              <p className="text-xs text-ink-600 mt-6">
                Este check-in é apenas um convite à reflexão e não substitui acompanhamento psicológico.
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}
