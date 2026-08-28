import { CreditCard, Eye, EyeOff } from 'lucide-react'
import type { CardBrand, CardDetails, CardValidationErrors } from '../../types/payment'
import { MastercardLogo, PaypalLogo, VisaLogo } from '../brand/PaymentLogos'
import { PaymentOptionShell } from './PaymentOptionShell'

interface CreditDebitCardOptionProps {
  selected: boolean
  onSelect: () => void
  card: CardDetails
  onCardChange: (patch: Partial<CardDetails>) => void
  errors?: CardValidationErrors
  cardBrand?: CardBrand
  showCvv?: boolean
  onToggleShowCvv?: () => void
}

const labelClass = 'font-sans text-[10.5px] font-bold uppercase tracking-[0.03em] text-ink-label sm:text-[11px]'
const inputClass =
  'h-[40px] w-full rounded-[12px] border border-transparent bg-[#F0EBFC] px-3.5 font-sans text-[13px] font-medium text-ink-title placeholder:text-ink-placeholder focus:border-brand/50 focus:bg-white focus:outline-none transition sm:text-[14px]'

/** Credit / debit card option — expanded by default in the design. */
export function CreditDebitCardOption({
  selected,
  onSelect,
  card,
  onCardChange,
  errors = {},
  cardBrand = 'generic',
  showCvv = false,
  onToggleShowCvv,
}: CreditDebitCardOptionProps) {
  return (
    <PaymentOptionShell
      id="card"
      label="Credit / Debit Card"
      icon={<CreditCard className="size-[20px]" strokeWidth={1.8} />}
      selected={selected}
      onSelect={onSelect}
    >
      <div className="flex flex-col gap-3">
        {/* CARD NUMBER */}
        <div className="flex flex-col gap-1">
          <label htmlFor="card-number" className={labelClass}>
            CARD NUMBER
          </label>
          <div className="relative">
            <input
              id="card-number"
              name="cardNumber"
              inputMode="numeric"
              autoComplete="cc-number"
              value={card.number}
              onChange={(event) => onCardChange({ number: event.target.value })}
              placeholder="4242 4242 4242 4242"
              className={`${inputClass} pr-[96px] sm:pr-[108px] ${errors.number ? 'border-rose-300 bg-rose-50/50' : ''}`}
            />
            {/* Card Brand Chips */}
            <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center gap-[4px] sm:right-3 sm:gap-1.5">
              <span
                className={`flex h-[22px] w-[28px] items-center justify-center rounded-[3px] border bg-white shadow-2xs transition-opacity sm:w-[30px] ${
                  cardBrand === 'visa' || cardBrand === 'generic' ? 'border-[#C5CDD0] opacity-100' : 'border-gray-200 opacity-40'
                }`}
              >
                <VisaLogo className="h-[9px] w-[22px]" />
              </span>
              <span
                className={`flex h-[22px] w-[26px] items-center justify-center rounded-[3px] border bg-white shadow-2xs transition-opacity sm:w-[28px] ${
                  cardBrand === 'mastercard' || cardBrand === 'generic' ? 'border-[#C5CDD0] opacity-100' : 'border-gray-200 opacity-40'
                }`}
              >
                <MastercardLogo className="h-[13px] w-5" />
              </span>
              <span
                className={`flex h-[22px] w-[20px] items-center justify-center rounded-[3px] border bg-white shadow-2xs transition-opacity sm:w-[22px] ${
                  cardBrand === 'paypal' || cardBrand === 'generic' ? 'border-[#C5CDD0] opacity-100' : 'border-gray-200 opacity-40'
                }`}
              >
                <PaypalLogo className="h-[13px] w-[10px]" />
              </span>
            </span>
          </div>
          {errors.number && (
            <p className="font-sans text-[10.5px] font-medium text-rose-500">{errors.number}</p>
          )}
        </div>

        {/* EXPIRY & CVV ROW */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="card-expiry" className={labelClass}>
              EXPIRY
            </label>
            <input
              id="card-expiry"
              name="cardExpiry"
              inputMode="numeric"
              autoComplete="cc-exp"
              placeholder="12/28"
              value={card.expiry}
              onChange={(event) => onCardChange({ expiry: event.target.value })}
              className={`${inputClass} ${errors.expiry ? 'border-rose-300 bg-rose-50/50' : ''}`}
            />
            {errors.expiry && (
              <p className="font-sans text-[10.5px] font-medium text-rose-500">{errors.expiry}</p>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="card-cvv" className={labelClass}>
              CVV
            </label>
            <div className="relative">
              <input
                id="card-cvv"
                name="cardCvv"
                type={showCvv ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="***"
                value={card.cvv}
                onChange={(event) => onCardChange({ cvv: event.target.value })}
                className={`${inputClass} pr-8 ${errors.cvv ? 'border-rose-300 bg-rose-50/50' : ''}`}
              />
              {onToggleShowCvv && (
                <button
                  type="button"
                  onClick={onToggleShowCvv}
                  aria-label={showCvv ? 'Hide CVV' : 'Show CVV'}
                  className="absolute inset-y-0 right-2 flex items-center text-ink-soft hover:text-ink transition"
                >
                  {showCvv ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                </button>
              )}
            </div>
            {errors.cvv && (
              <p className="font-sans text-[10.5px] font-medium text-rose-500">{errors.cvv}</p>
            )}
          </div>
        </div>

        {/* CARDHOLDER NAME */}
        <div className="flex flex-col gap-1">
          <label htmlFor="card-holder" className={labelClass}>
            CARDHOLDER NAME
          </label>
          <input
            id="card-holder"
            name="cardHolder"
            autoComplete="cc-name"
            placeholder="Alex Johnson"
            value={card.holder}
            onChange={(event) => onCardChange({ holder: event.target.value })}
            className={`${inputClass} ${errors.holder ? 'border-rose-300 bg-rose-50/50' : ''}`}
          />
          {errors.holder && (
            <p className="font-sans text-[10.5px] font-medium text-rose-500">{errors.holder}</p>
          )}
        </div>
      </div>
    </PaymentOptionShell>
  )
}
