import { Check, Loader2, X } from 'lucide-react'
import type { FormEvent } from 'react'
import type { PromoCode } from '../types/payment'

interface PromoCodeCardProps {
  promo: PromoCode
  value: string
  onValueChange: (value: string) => void
  onApply: () => void
  onRemove?: () => void
  error?: string | null
  isLoading?: boolean
}

export function PromoCodeCard({
  promo,
  value,
  onValueChange,
  onApply,
  onRemove,
  error,
  isLoading,
}: PromoCodeCardProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onApply()
  }

  return (
    <section
      aria-labelledby="promo-code-heading"
      className="
        flex flex-col
        rounded-[22px]
        border border-brand-line/60
        bg-white
        p-4
        shadow-[0_4px_24px_rgba(0,0,0,0.03)]
        sm:p-5
      "
    >
      <div className="flex items-center justify-between">
        <h2
          id="promo-code-heading"
          className="
            font-heading
            text-[14px]
            leading-[20px]
            font-bold
            text-ink-heading
            sm:text-[15px]
          "
        >
          Promo Code
        </h2>

        {promo.applied && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label="Remove promo code"
            className="flex items-center gap-1 text-[10px] font-semibold text-rose-500 hover:underline"
          >
            <X className="size-3" />
            Remove
          </button>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-3 flex items-center gap-2"
      >
        <label
          htmlFor="promo-code"
          className="sr-only"
        >
          Promo code
        </label>

        <input
          id="promo-code"
          name="promoCode"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          placeholder={promo.applied ? `Applied: ${promo.code}` : 'Enter Promo code'}
          className={`
            h-[38px]
            min-w-0
            flex-1
            rounded-[8px]
            border
            bg-[#F5F7F8]
            px-3
            font-sans
            text-[11.5px]
            text-ink-heading
            placeholder:text-ink-placeholder
            focus:border-brand
            focus:bg-white
            focus:outline-none
            transition
            sm:text-[12px]
            ${error ? 'border-rose-300 bg-rose-50/50' : 'border-[#D9DDE2]'}
          `}
        />

        <button
          type="submit"
          disabled={isLoading || !value.trim()}
          className="
            flex
            h-[38px]
            w-[74px]
            shrink-0
            items-center
            justify-center
            rounded-[10px]
            bg-[linear-gradient(135deg,#A075F9_0%,#5C24FF_100%)]
            font-sans
            text-[11.5px]
            font-bold
            text-white
            shadow-sm
            transition
            hover:brightness-105
            active:scale-95
            disabled:opacity-50
            disabled:cursor-not-allowed
            sm:w-[80px]
            sm:text-[12px]
          "
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin text-white" />
          ) : (
            'Apply'
          )}
        </button>
      </form>

      {/* STATUS / FEEDBACK MESSAGE */}
      <div className="min-h-[22px] pt-1.5">
        {error ? (
          <p
            role="alert"
            className="font-sans text-[11px] leading-[15px] font-medium text-rose-500"
          >
            {error}
          </p>
        ) : promo.applied ? (
          <p
            aria-live="polite"
            className="flex items-center gap-1 font-sans text-[11.5px] leading-[16px] font-semibold text-brand sm:text-[12px]"
          >
            <Check className="size-3.5 text-brand stroke-[2.5]" />
            <span>Discount applied: ${promo.discount.toFixed(0)}</span>
          </p>
        ) : (
          <p className="font-sans text-[10.5px] text-ink-soft">
            Try codes: HEALTH20, WELCOME10, SUPER50
          </p>
        )}
      </div>
    </section>
  )
}