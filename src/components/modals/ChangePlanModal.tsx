import { Award, Check, Sparkles, X } from 'lucide-react'
import { useEffect } from 'react'
import { subscriptionPlans } from '../../data/paymentData'
import type { SubscriptionPlan } from '../../types/payment'

interface ChangePlanModalProps {
  isOpen: boolean
  onClose: () => void
  currentPlan: SubscriptionPlan
  onSelectPlan: (planId: string) => void
}

export function ChangePlanModal({
  isOpen,
  onClose,
  currentPlan,
  onSelectPlan,
}: ChangePlanModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="change-plan-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[24px] border border-brand-line/40 bg-white p-6 shadow-2xl transition-all">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-brand-tint text-brand">
            <Award className="size-5" />
          </div>
          <div>
            <h2 id="change-plan-title" className="font-heading text-lg font-bold text-ink">
              Choose Subscription Plan
            </h2>
            <p className="font-sans text-xs text-ink-soft">
              Switch plans to unlock extra consultation discounts and VIP care
            </p>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {subscriptionPlans.map((plan) => {
            const isSelected = currentPlan.id === plan.id
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-4 transition-all ${
                  isSelected
                    ? 'border-brand bg-purple-50/50 shadow-md ring-2 ring-brand/20'
                    : 'border-gray-200 bg-white hover:border-brand/40 hover:shadow-sm'
                }`}
              >
                {isSelected && (
                  <span className="absolute -top-2.5 right-3 rounded-full bg-brand px-2.5 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider">
                    Current
                  </span>
                )}

                <div>
                  <h3 className="font-heading text-sm font-bold text-ink">{plan.name}</h3>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-xl font-bold text-ink">
                      ${plan.priceMonthly}
                    </span>
                    <span className="text-[10px] text-ink-soft">/ month</span>
                  </div>

                  <div className="mt-2.5 rounded-lg bg-white/80 p-2 border border-purple-100">
                    <span className="text-xs font-semibold text-brand">
                      {plan.discount > 0 ? `Save $${plan.discount} on visits` : 'Standard Pricing'}
                    </span>
                  </div>

                  <ul className="mt-3 flex flex-col gap-1.5 text-[11px] text-ink-body">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-1.5">
                        <Check className="size-3 text-brand shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  disabled={isSelected}
                  className={`mt-4 w-full rounded-xl py-2 font-sans text-xs font-bold transition ${
                    isSelected
                      ? 'bg-brand text-white cursor-default'
                      : 'bg-gray-100 text-ink-nav hover:bg-brand-tint hover:text-brand'
                  }`}
                >
                  {isSelected ? 'Active Plan' : 'Select Plan'}
                </button>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 text-xs text-ink-soft border border-gray-100">
          <span className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-brand" />
            Discounts are automatically calculated at checkout
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-brand hover:underline"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
