import { Check, Landmark } from 'lucide-react'
import { popularBanks } from '../../data/paymentData'
import { PaymentOptionShell } from './PaymentOptionShell'

interface NetBankingOptionProps {
  selected: boolean
  onSelect: () => void
  selectedBank?: string
  onSelectBank?: (bankId: string) => void
}

/** Net banking option — compact row that reveals bank selection when selected. */
export function NetBankingOption({
  selected,
  onSelect,
  selectedBank = 'hdfc',
  onSelectBank,
}: NetBankingOptionProps) {
  return (
    <PaymentOptionShell
      id="netbanking"
      label="Net Banking"
      icon={<Landmark className="size-[18px]" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
      variant="row"
    >
      <div className="flex flex-col gap-2">
        <label className="font-sans text-[10.5px] font-bold uppercase tracking-[0.03em] text-ink-label">
          Select Bank
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {popularBanks.map((bank) => {
            const isBankSelected = selectedBank === bank.id
            return (
              <button
                key={bank.id}
                type="button"
                onClick={() => onSelectBank?.(bank.id)}
                className={`flex items-center justify-between rounded-xl border p-2 text-left text-xs transition ${
                  isBankSelected
                    ? 'border-brand bg-brand-tint/60 font-bold text-brand shadow-xs'
                    : 'border-gray-200 bg-white text-ink-heading hover:bg-gray-50'
                }`}
              >
                <span className="truncate">{bank.name}</span>
                {isBankSelected && <Check className="size-3 text-brand shrink-0" />}
              </button>
            )
          })}
        </div>
      </div>
    </PaymentOptionShell>
  )
}
