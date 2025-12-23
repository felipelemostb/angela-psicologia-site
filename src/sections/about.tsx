import { Container } from '@/components/container'
import { SectionTitle } from '@/components/section-title'
import { FadeIn } from '@/components/animated'
import Image from 'next/image'
import angela from '../assets/images/angela.png'

export function About() {
  return (
    <section aria-labelledby="sobre">
      <Container className="py-16 sm:py-24">
        <SectionTitle title="Um pouco sobre mim" />

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* FOTO */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <FadeIn>
              <div className="flower-frame w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full relative">
                <div className="absolute inset-[14px] rounded-full overflow-hidden">
                  <Image
                    src={angela}
                    alt="Foto da psicóloga Ângela"
                    fill
                    sizes="(min-width: 1024px) 380px, 80vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </FadeIn>
          </div>

          {/* TEXTO */}
          <div className="lg:col-span-7 flex justify-center order-1 lg:order-2">
            <div className="max-w-prose text-center lg:text-left">
              <FadeIn>
                <p className="text-ink-900 text-xl sm:text-2xl leading-relaxed">
                  Sou Ângela, psicóloga, 31 anos, mãe e alguém que ama a vida em seus detalhes.
                  Acredito que cada pessoa tem um ritmo e uma história única.
                  Meu cuidado é acolher você como é, com escuta atenta, sensibilidade e respeito ao seu tempo.
                </p>
              </FadeIn>

              <FadeIn>
                <p className="mt-6 text-ink-800 text-lg leading-relaxed">
                  Trabalho com leveza e presença: sem pressa, sem rótulos e sem jargões.
                  Juntas(os), criamos um espaço seguro para reconhecer sentimentos,
                  dar nome às experiências e construir caminhos possíveis.
                  Ética, sigilo e responsabilidade guiam todo o processo terapêutico.
                </p>
              </FadeIn>

              <FadeIn>
                <p className="mt-6 text-ink-700 text-base">
                  Atendimento exclusivamente online mediante agendamento. CRP 12/15440.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
