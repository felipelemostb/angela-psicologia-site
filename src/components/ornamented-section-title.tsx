import { ReactNode } from 'react'

function BotanicalBranch({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Haste principal */}
        <path d="M2 12 C 20 10, 45 14, 118 12" />
        {/* Ramos e folhas pequenos */}
        <path d="M18 11 C 16 9, 14 8, 12 8" />
        <path d="M18 13 C 16 15, 14 16, 12 16" />
        <path d="M34 12 C 32 10.5, 30 9.5, 28 9.5" />
        <path d="M34 12 C 32 13.5, 30 14.5, 28 14.5" />
        <path d="M52 11.5 C 50 10, 48 9, 46 9" />
        <path d="M52 12.5 C 50 14, 48 15, 46 15" />
        {/* Pequenas flores estilizadas (asteriscos sutis) */}
        <g opacity="0.7">
          <path d="M24 12 l2 -2 m-2 2 l-2 -2 m2 2 l2 2 m-2 -2 l-2 2" />
          <path d="M60 12 l1.8 -1.8 m-1.8 1.8 l-1.8 -1.8 m1.8 1.8 l1.8 1.8 m-1.8 -1.8 l-1.8 1.8" />
        </g>
      </g>
    </svg>
  )
}

export function OrnamentedSectionTitle({ title, subtitle, className = '' }: { title: string; subtitle?: string; className?: string }) {
  return (
    <div className={`mb-8 text-center ${className}`}>
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        {/* Ornamento esquerdo (desktop) */}
        <div className="hidden sm:block text-olive-400/50">
          <BotanicalBranch className="h-5 md:h-6" />
        </div>

        {/* Título */}
        <h2 className="text-3xl sm:text-4xl font-semibold text-ink-900">
          {title}
        </h2>

        {/* Ornamento direito (espelhado no desktop) */}
        <div className="hidden sm:block text-olive-400/50">
          <div className="scale-x-[-1]">
            <BotanicalBranch className="h-5 md:h-6" />
          </div>
        </div>
      </div>
      {subtitle && (
        <p className="mt-2 text-ink-700 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  )
}
