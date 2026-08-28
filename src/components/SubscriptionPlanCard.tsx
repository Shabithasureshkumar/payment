import { Award } from 'lucide-react'
import type { SubscriptionPlan } from '../types/payment'

interface SubscriptionPlanCardProps {
  plan: SubscriptionPlan
  onChangePlan: () => void
}

export function SubscriptionPlanCard({
  plan,
  onChangePlan,
}: SubscriptionPlanCardProps) {
  return (
    <section
      aria-labelledby="subscription-plan-heading"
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
      <h2
        id="subscription-plan-heading"
        className="
          font-heading
          text-[14px]
          leading-[20px]
          font-bold
          text-ink-heading
          sm:text-[15px]
        "
      >
        Subscription Plan
      </h2>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="
              flex
              size-[46px]
              shrink-0
              items-center
              justify-center
              rounded-[14px]
              bg-[#EFE8FF]
              text-brand
              shadow-sm
              sm:size-[48px]
            "
          >
            <Award
              className="size-[24px]"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>

          <div className="flex min-w-0 flex-col">
            <span
              className="
                truncate
                font-heading
                text-[14px]
                leading-[19px]
                font-bold
                text-brand
                sm:text-[15px]
              "
            >
              {plan.name}
            </span>

            <span
              className="
                truncate
                font-sans
                text-[11px]
                leading-[15px]
                font-medium
                text-[#6B38D4]
                sm:text-[11.5px]
              "
            >
              {plan.status}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onChangePlan}
          className="
            h-[34px]
            shrink-0
            rounded-[9px]
            border border-brand/15
            bg-[#EFE8FF]
            px-3.5
            font-sans
            text-[11px]
            font-bold
            text-brand
            transition
            hover:bg-[#E4D9FF]
            active:scale-95
            sm:text-[11.5px]
          "
        >
          Change
        </button>
      </div>
    </section>
  )
}