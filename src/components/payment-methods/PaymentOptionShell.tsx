import { ChevronDown, ChevronRight, ChevronUp } from 'lucide-react'
import type { ReactNode } from 'react'

interface PaymentOptionShellProps {
  id: string
  label: string
  icon: ReactNode
  selected: boolean
  onSelect: () => void
  /** Compact rows (Net Banking / Digital Wallet) use lighter chrome. */
  variant?: 'panel' | 'row'
  /** Always-visible content under the header, e.g. the UPI provider strip. */
  preview?: ReactNode
  /** Body revealed only while the option is selected. */
  children?: ReactNode
}

export function PaymentOptionShell({
  id,
  label,
  icon,
  selected,
  onSelect,
  variant = 'panel',
  preview,
  children,
}: PaymentOptionShellProps) {
  const panelId = `${id}-panel`
  const isPanel = variant === 'panel'

  const surface = selected
    ? 'border-2 border-[#6028F4] bg-[#FAF8FF]'
    : isPanel
      ? 'border border-[#E5E2F0] bg-[#FAFAFA]'
      : 'border border-[#E5E2F0] bg-white'

  return (
    <div
      className={`
        rounded-[16px]
        ${isPanel ? 'p-3.5 sm:p-4' : 'px-3.5 py-3'}
        ${surface}
        transition-all
        duration-200
      `}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-expanded={children ? selected : undefined}
        aria-controls={children ? panelId : undefined}
        className="flex w-full items-center justify-between gap-3 text-left focus:outline-none"
      >
        <span className="flex items-center gap-3">
          <span
            className={`
              flex
              size-6
              shrink-0
              items-center
              justify-center
              ${selected ? 'text-[#6028F4]' : 'text-ink-heading'}
            `}
          >
            {icon}
          </span>
          <span
            className={`
              font-sans
              text-ink-heading
              ${
                isPanel
                  ? 'text-[14px] font-bold sm:text-[15px]'
                  : 'text-[13.5px] font-semibold sm:text-[14px]'
              }
            `}
          >
            {label}
          </span>
        </span>

        {isPanel ? (
          selected ? (
            <ChevronUp
              className="size-[18px] shrink-0 text-ink-heading"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              className="size-[18px] shrink-0 text-ink-heading"
              aria-hidden="true"
            />
          )
        ) : selected ? (
          <ChevronDown
            className="size-[18px] shrink-0 text-ink-heading"
            aria-hidden="true"
          />
        ) : (
          <ChevronRight
            className="size-[18px] shrink-0 text-ink-heading"
            aria-hidden="true"
          />
        )}
      </button>

      {preview && <div className="pt-2.5">{preview}</div>}

      {children && selected && (
        <div id={panelId} className="mt-3.5 border-t border-[#E8E4F5] pt-3.5">
          {children}
        </div>
      )}
    </div>
  )
}
