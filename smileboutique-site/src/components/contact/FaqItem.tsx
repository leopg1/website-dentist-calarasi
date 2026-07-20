import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'

type Props = {
  question: string
  children: ReactNode
}

/** Element de acordeon accesibil, construit pe <details>/<summary>. */
export default function FaqItem({ question, children }: Props) {
  return (
    <details className="group card-surface overflow-hidden transition hover:border-azure-200">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
        <span className="text-[16px] font-bold leading-snug text-azure-950">{question}</span>
        <span
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure-50 text-azure-600 transition duration-300 group-open:rotate-180 group-open:bg-ember-50 group-open:text-ember-600"
          aria-hidden="true"
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </summary>
      <div className="border-t border-azure-100 px-6 pb-6 pt-4 text-[15px] leading-relaxed text-azure-900/75">
        {children}
      </div>
    </details>
  )
}
