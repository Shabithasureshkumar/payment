import { Check, Wallet } from 'lucide-react'
import { availableWallets } from '../../data/paymentData'
import { PaymentOptionShell } from './PaymentOptionShell'

interface DigitalWalletOptionProps {
  selected: boolean
  onSelect: () => void
  selectedWallet?: string
  onSelectWallet?: (walletId: string) => void
}

/** Digital wallet option — compact row that reveals wallet selection when selected. */
export function DigitalWalletOption({
  selected,
  onSelect,
  selectedWallet = 'apple-pay',
  onSelectWallet,
}: DigitalWalletOptionProps) {
  return (
    <PaymentOptionShell
      id="wallet"
      label="Digital Wallet"
      icon={<Wallet className="size-[18px]" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
      variant="row"
    >
      <div className="flex flex-col gap-2">
        <label className="font-sans text-[10.5px] font-bold uppercase tracking-[0.03em] text-ink-label">
          Choose Wallet
        </label>
        <div className="grid grid-cols-2 gap-2">
          {availableWallets.map((wallet) => {
            const isWalletSelected = selectedWallet === wallet.id
            return (
              <button
                key={wallet.id}
                type="button"
                onClick={() => onSelectWallet?.(wallet.id)}
                className={`flex items-center justify-between rounded-xl border p-2.5 text-left text-xs transition ${
                  isWalletSelected
                    ? 'border-brand bg-brand-tint/60 font-bold text-brand shadow-xs'
                    : 'border-gray-200 bg-white text-ink-heading hover:bg-gray-50'
                }`}
              >
                <span className="truncate">{wallet.name}</span>
                {isWalletSelected && <Check className="size-3 text-brand shrink-0" />}
              </button>
            )
          })}
        </div>
      </div>
    </PaymentOptionShell>
  )
}
