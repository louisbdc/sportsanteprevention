import { Activity, Briefcase, HeartPulse } from 'lucide-react'
import DisplayCards from '@/components/ui/display-cards'

/** Effet "pile en éventail" (before/grayscale) pour les 2 cartes du fond. */
const STACK_FX =
  "before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-border before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0"

/**
 * Les 3 métiers SSP présentés en éventail (composant shadcn `display-cards`
 * adapté à l'identité marine/orange). Survol = colorisation + déploiement.
 */
const metierCards = [
  {
    icon: <Activity className="size-4 text-white" />,
    title: 'Kinésithérapeutes',
    description: 'Le corps & le mouvement',
    date: '4 praticiens · TMS, dos, postures',
    iconBgClassName: 'bg-marine',
    titleClassName: 'text-marine',
    className: `[grid-area:stack] hover:-translate-y-10 ${STACK_FX}`,
  },
  {
    icon: <HeartPulse className="size-4 text-white" />,
    title: 'Psychologues',
    description: "L'esprit & le collectif",
    date: '3 praticiennes · RPS, stress, QVT',
    iconBgClassName: 'bg-marine',
    titleClassName: 'text-marine',
    className: `[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 ${STACK_FX}`,
  },
  {
    icon: <Briefcase className="size-4 text-white" />,
    title: 'Ergothérapeutes',
    description: "Le quotidien & l'autonomie",
    date: '3 praticiennes · poste, maintien emploi',
    iconBgClassName: 'bg-orange',
    titleClassName: 'text-marine',
    className: '[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10',
  },
]

export default function MetiersCards() {
  return <DisplayCards cards={metierCards} />
}
