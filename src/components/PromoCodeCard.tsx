import type { FormEvent } from 'react'
import type { PromoCode } from '../types/payment'

interface PromoCodeCardProps {
  promo: PromoCode
  value: string
  onValueChange: (value: string) => void
  onApply: () => void
}

export function PromoCodeCard({
  promo,
  value,
  onValueChange,
  onApply,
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
        rounded-[20px]
        border border-brand-violet/25
        bg-white
        px-4
        py-4
        shadow-[0_4px_29px_rgba(0,0,0,0.05)]

        sm:rounded-[21px]
        sm:px-4
        sm:py-5
      "
    >
      <h2
        id="promo-code-heading"
        className="
          font-heading
          text-[15px]
          leading-[20px]
          font-semibold
          text-ink-muted

          sm:text-[16px]
          sm:leading-[21px]
        "
      >
        Promo Code
      </h2>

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
          onChange={(event) =>
            onValueChange(event.target.value)
          }
          placeholder="Enter Promo code"
          className="
            h-[36px]
            min-w-0
            flex-1
            rounded-[7px]
            border-[1px]
            border-[#D3D3D3]
            bg-[#F5F7F8]
            px-3
            font-sans
            text-[11px]
            text-ink-muted
            placeholder:text-ink-placeholder
            focus:border-brand
            focus:outline-none

            sm:text-[12px]
          "
        />

        <button
          type="submit"
          className="
            h-[36px]
            w-[72px]
            shrink-0
            rounded-[10px]
            bg-[linear-gradient(163deg,#A075F9_0%,#5C24FF_100%)]
            font-sans
            text-[11px]
            font-semibold
            text-white
            transition
            hover:brightness-105

            sm:w-[80px]
            sm:text-[12px]
          "
        >
          Apply
        </button>
      </form>

      <p
        aria-live="polite"
        className="
          min-h-[28px]
          pt-2
          font-sans
          text-[11px]
          leading-[16px]
          text-brand-violet

          sm:text-[12px]
        "
      >
        {promo.applied
          ? `Discount applied: $${promo.discount}`
          : ''}
      </p>
    </section>
  )
}