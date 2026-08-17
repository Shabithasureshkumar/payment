import { Wallet } from 'lucide-react'
import { PaymentOptionShell } from './PaymentOptionShell'

interface DigitalWalletOptionProps {
  selected: boolean
  onSelect: () => void
}

/** Digital wallet option — compact row that reveals a short note when selected. */
export function DigitalWalletOption({ selected, onSelect }: DigitalWalletOptionProps) {
  return (
    <PaymentOptionShell
      id="wallet"
      label="Digital Wallet"
      icon={<Wallet className="size-4" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
      variant="row"
    >
      <p className="font-sans text-[13px] leading-[1.5] text-ink-heading/70">
        Pay from your linked wallet balance. No card details required.
      </p>
    </PaymentOptionShell>
  )
}
