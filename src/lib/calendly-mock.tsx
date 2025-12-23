'use client'
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Pequeno utilitário para formatar datas e gerar slots
function addDays(date: Date, days: number) {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

function toISODate(date: Date) {
  return date.toISOString().slice(0, 10)
}

function formatDateLong(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long', day: '2-digit', month: 'long'
  }).format(date)
}

function formatTimeLabel(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit', minute: '2-digit'
  }).format(date)
}

function generateNextDays(count = 14) {
  const today = new Date()
  const days: { key: string, date: Date, label: string }[] = []
  for (let i = 0; i < count; i++) {
    const d = addDays(today, i)
    days.push({ key: toISODate(d), date: d, label: formatDateLong(d) })
  }
  return days
}

function generateTimeSlots(baseDate: Date) {
  // Gera horários a cada 30min entre 08:00 e 18:00, excluindo horário de almoço 12:00-13:00
  const start = new Date(baseDate)
  start.setHours(8, 0, 0, 0)
  const end = new Date(baseDate)
  end.setHours(18, 0, 0, 0)

  const slots: Date[] = []
  const cursor = new Date(start)
  while (cursor < end) {
    const h = cursor.getHours()
    const isLunch = h === 12
    if (!isLunch) slots.push(new Date(cursor))
    cursor.setMinutes(cursor.getMinutes() + 30)
  }
  return slots
}

export type CalendlyMockData = {
  name: string
  email: string
  notes?: string
  dateISO: string
  timeISO: string
}

export function CalendlyMock({ triggerText = 'Agendar sessão' }: { triggerText?: string }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<'date' | 'time' | 'details' | 'confirm'>('date')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTimeISO, setSelectedTimeISO] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')

  const days = useMemo(() => generateNextDays(14), [])
  const selectedDateObj = useMemo(() => selectedDate ? new Date(selectedDate) : null, [selectedDate])
  const timeSlots = useMemo(() => selectedDateObj ? generateTimeSlots(selectedDateObj) : [], [selectedDateObj])

  function reset() {
    setStep('date')
    setSelectedDate(null)
    setSelectedTimeISO(null)
    setName('')
    setEmail('')
    setNotes('')
  }

  function close() {
    setOpen(false)
    // Dá um pequeno tempo para animação terminar antes de limpar
    setTimeout(() => reset(), 200)
  }

  function canGoNextFromDetails() {
    const emailOk = /.+@.+\..+/.test(email)
    return name.trim().length >= 2 && emailOk
  }

  const summary = useMemo(() => {
    if (!selectedDate || !selectedTimeISO) return ''
    const d = new Date(selectedDate)
    const t = new Date(selectedTimeISO)
    const readableDate = formatDateLong(d)
    const readableTime = formatTimeLabel(t)
    return `${readableDate}, ${readableTime}`
  }, [selectedDate, selectedTimeISO])

  return (
    <div>
      <button onClick={() => setOpen(true)} className="btn btn-primary">{triggerText}</button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex items-center justify-center p-4"
            aria-modal
            role="dialog"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl shadow-xl border border-ink-100 w-full max-w-xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl text-ink-900">Agendamento</h3>
                  <p className="text-ink-700 mt-1">Simulação de agendamento (Calendly). No deploy, podemos embutir o widget real.</p>
                </div>
                <button onClick={close} className="btn btn-ghost">Fechar</button>
              </div>

              {/* Steps */}
              <div className="mt-4">
                <ol className="flex items-center gap-2 text-sm text-ink-600">
                  {['Data', 'Horário', 'Seus dados', 'Confirmação'].map((label, i) => {
                    const labels: Record<typeof step, number> = { date: 0, time: 1, details: 2, confirm: 3 }
                    const current = labels[step]
                    const idx = i
                    const done = idx < current
                    const active = idx === current
                    return (
                      <li key={label} className={`flex items-center gap-2 ${done ? 'text-emerald-700' : active ? 'text-ink-900' : ''}`}>
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs border ${done ? 'bg-emerald-600 text-white border-emerald-600' : active ? 'bg-ink-900 text-white border-ink-900' : 'border-ink-300 text-ink-700'}`}>{i + 1}</span>
                        <span>{label}</span>
                      </li>
                    )
                  })}
                </ol>
              </div>

              <div className="mt-6">
                <AnimatePresence mode="wait">
                  {step === 'date' && (
                    <motion.div key="step-date" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <p className="text-ink-700 mb-3">Escolha uma data:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-auto pr-1">
                        {days.map(d => (
                          <button
                            key={d.key}
                            className={`card text-left p-3 hover:ring-1 hover:ring-ink-200 ${selectedDate === d.key ? 'ring-2 ring-emerald-500' : ''}`}
                            onClick={() => { setSelectedDate(d.key); setStep('time') }}
                          >
                            <div className="font-medium capitalize">{d.label}</div>
                            <div className="text-xs text-ink-600">Vagas disponíveis</div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 'time' && selectedDateObj && (
                    <motion.div key="step-time" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <p className="text-ink-700 mb-3">Selecione um horário para {formatDateLong(selectedDateObj)}:</p>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-56 overflow-auto pr-1">
                        {timeSlots.map((t) => {
                          const iso = t.toISOString()
                          const selected = selectedTimeISO === iso
                          return (
                            <button
                              key={iso}
                              className={`card p-2 text-sm text-center hover:ring-1 hover:ring-ink-200 ${selected ? 'ring-2 ring-emerald-500' : ''}`}
                              onClick={() => { setSelectedTimeISO(iso); setStep('details') }}
                            >
                              {formatTimeLabel(t)}
                            </button>
                          )
                        })}
                      </div>
                      <div className="flex justify-between mt-4">
                        <button className="btn btn-ghost" onClick={() => setStep('date')}>Voltar</button>
                        <button className="btn btn-ghost" onClick={() => setStep('details')} disabled={!selectedTimeISO}>Continuar</button>
                      </div>
                    </motion.div>
                  )}

                  {step === 'details' && (
                    <motion.div key="step-details" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <div className="card p-4">
                        <p className="text-ink-700 mb-3">Preencha seus dados para confirmar o agendamento:</p>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm text-ink-700 mb-1" htmlFor="cm-name">Nome</label>
                            <input id="cm-name" className="input w-full" placeholder="Seu nome" value={name} onChange={e => setName(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-sm text-ink-700 mb-1" htmlFor="cm-email">Email</label>
                            <input id="cm-email" type="email" className="input w-full" placeholder="voce@email.com" value={email} onChange={e => setEmail(e.target.value)} />
                          </div>
                          <div>
                            <label className="block text-sm text-ink-700 mb-1" htmlFor="cm-notes">Observações (opcional)</label>
                            <textarea id="cm-notes" className="textarea w-full" rows={3} placeholder="Breve contexto, preferências..." value={notes} onChange={e => setNotes(e.target.value)} />
                          </div>
                        </div>
                        <div className="flex justify-between mt-4">
                          <button className="btn btn-ghost" onClick={() => setStep('time')}>Voltar</button>
                          <button className="btn btn-primary" onClick={() => setStep('confirm')} disabled={!canGoNextFromDetails()}>Confirmar</button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 'confirm' && (
                    <motion.div key="step-confirm" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                      <div className="card p-4 space-y-3">
                        <h4 className="font-medium text-ink-900">Sessão confirmada!</h4>
                        <p className="text-ink-700">Obrigado, {name.split(' ')[0] || 'tudo certo'}.</p>
                        <ul className="text-ink-700 text-sm list-disc pl-5 space-y-1">
                          <li>Quando: <span className="font-medium">{summary}</span></li>
                          <li>Contato: <span className="font-medium">{email}</span></li>
                          {notes && <li>Observações: <span className="font-medium">{notes}</span></li>}
                        </ul>
                        <p className="text-ink-700">Você receberá um email de confirmação e o link da chamada (simulado).</p>
                        <div className="flex justify-between pt-2">
                          <button className="btn btn-ghost" onClick={() => setStep('details')}>Editar</button>
                          <button className="btn btn-primary" onClick={close}>Concluir</button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 text-xs text-ink-600">
                <p>Preferir conversar antes? Você pode falar pelo WhatsApp para combinar um horário.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
