import { CreditCard } from 'lucide-react'
import type { CardDetails } from '../../types/payment'
import { MastercardLogo, PaypalLogo, VisaLogo } from '../brand/PaymentLogos'
import { PaymentOptionShell } from './PaymentOptionShell'

interface CreditDebitCardOptionProps {
  selected: boolean
  onSelect: () => void
  card: CardDetails
  onCardChange: (patch: Partial<CardDetails>) => void
}

const labelClass = 'font-sans text-[11px] font-bold uppercase tracking-[0.01em] text-ink-label'
const inputClass =
  'h-[39px] w-full rounded-[12px] border border-transparent bg-brand-violet/10 px-4 font-sans text-[14px] text-ink-heading placeholder:text-ink-heading/40 focus:border-brand/40 focus:outline-none'
const logoChip =
  'flex h-[23px] w-6 shrink-0 items-center justify-center rounded-[3px] border border-[#C5CDD0] bg-white sm:w-7'

/** Credit / debit card option — expanded by default in the design. */
export function CreditDebitCardOption({
  selected,
  onSelect,
  card,
  onCardChange,
}: CreditDebitCardOptionProps) {
  return (
    <PaymentOptionShell
      id="card"
      label="Credit / Debit Card"
      icon={<CreditCard className="size-[19px]" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="card-number" className={labelClass}>
            Card number
          </label>
          <div className="relative">
            <input
              id="card-number"
              name="cardNumber"
              inputMode="numeric"
              autoComplete="off"
              value={card.number}
              onChange={(event) => onCardChange({ number: event.target.value })}
              className={`${inputClass} pr-[92px] sm:pr-[108px]`}
            />
            <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center gap-[3px] sm:right-3 sm:gap-1">
              <span className={logoChip}>
                <VisaLogo className="h-[9px] w-[22px]" />
              </span>
              <span className={logoChip}>
                <MastercardLogo className="h-[13px] w-5" />
              </span>
              <span className={logoChip}>
                <PaypalLogo className="h-[14px] w-[11px]" />
              </span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="card-expiry" className={labelClass}>
              Expiry
            </label>
            <input
              id="card-expiry"
              name="cardExpiry"
              inputMode="numeric"
              autoComplete="off"
              placeholder="MM/YY"
              value={card.expiry}
              onChange={(event) => onCardChange({ expiry: event.target.value })}
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="card-cvv" className={labelClass}>
              CVV
            </label>
            <input
              id="card-cvv"
              name="cardCvv"
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={card.cvv}
              onChange={(event) => onCardChange({ cvv: event.target.value })}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="card-holder" className={labelClass}>
            Cardholder name
          </label>
          <input
            id="card-holder"
            name="cardHolder"
            autoComplete="off"
            value={card.holder}
            onChange={(event) => onCardChange({ holder: event.target.value })}
            className={inputClass}
          />
        </div>
      </div>
    </PaymentOptionShell>
  )
}
