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
        id="subscription-plan-heading"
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
        Subscription Plan
      </h2>

      <div className="mt-3 flex items-center gap-3">
        <span
          className="
            flex
            size-[46px]
            shrink-0
            items-center
            justify-center
            rounded-[12px]
            bg-brand-tint
            text-brand-violet

            sm:size-[50px]
          "
        >
          <Award
            className="size-[23px] sm:size-[25px]"
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </span>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span
            className="
              truncate
              font-heading
              text-[14px]
              leading-[19px]
              font-medium
              text-brand-violet

              sm:text-[15px]
            "
          >
            {plan.name}
          </span>

          <span
            className="
              truncate
              font-sans
              text-[10px]
              leading-[15px]
              text-brand-violet

              sm:text-[11px]
            "
          >
            {plan.status}
          </span>
        </div>

        <button
          type="button"
          onClick={onChangePlan}
          className="
            h-[34px]
            shrink-0
            rounded-[8px]
            border border-brand-violet/15
            bg-brand-violet/15
            px-3
            font-sans
            text-[10px]
            leading-[14px]
            font-semibold
            text-brand-violet
            transition
            hover:bg-brand-violet/25

            sm:w-[80px]
            sm:text-[11px]
          "
        >
          Change
        </button>
      </div>
    </section>
  )
}