import { Landmark } from 'lucide-react'
import { PaymentOptionShell } from './PaymentOptionShell'

interface NetBankingOptionProps {
  selected: boolean
  onSelect: () => void
}

/** Net banking option — compact row that reveals a short note when selected. */
export function NetBankingOption({ selected, onSelect }: NetBankingOptionProps) {
  return (
    <PaymentOptionShell
      id="netbanking"
      label="Net Banking"
      icon={<Landmark className="size-4" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
      variant="row"
    >
      <p className="font-sans text-[13px] leading-[1.5] text-ink-heading/70">
        You will be redirected to your bank to authorise this payment securely.
      </p>
    </PaymentOptionShell>
  )
}
