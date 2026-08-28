import { LayoutGrid, Menu, X } from 'lucide-react'
import { useEffect } from 'react'
import type { NavItem } from '../types/payment'

interface DashboardNavigationProps {
  items: NavItem[]
  activeId: string
  onSelect: (id: string) => void
  mobileMenuOpen: boolean
  onToggleMobileMenu: () => void
}

export function DashboardNavigation({
  items,
  activeId,
  onSelect,
  mobileMenuOpen,
  onToggleMobileMenu,
}: DashboardNavigationProps) {
  const [primary, ...rest] = items

  return (
    <>
      {/* =====================================================
          MOBILE NAV BUTTON
         ===================================================== */}
      <div className="flex items-center gap-2 lg:hidden">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label={
            mobileMenuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          className="
            flex
            size-10
            items-center
            justify-center
            rounded-xl
            border
            border-black/[0.06]
            bg-white
            text-ink-nav
            shadow-[0_2px_10px_rgba(31,38,135,0.06)]
            transition
            hover:bg-gray-50
            active:scale-95
          "
        >
          {mobileMenuOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>

        {/* Active mobile tab indicator */}
        <span
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-[linear-gradient(135deg,#7654F6_0%,#6330F2_100%)]
            px-3.5
            py-2
            text-white
            shadow-sm
          "
        >
          <LayoutGrid
            className="size-4"
            strokeWidth={2.3}
          />
          <span className="font-nav text-[13px] font-bold">
            {items.find((i) => i.id === activeId)?.label ?? primary.label}
          </span>
        </span>
      </div>

      {/* =====================================================
          DESKTOP NAV
         ===================================================== */}
      <nav
        aria-label="Main"
        className="
          hidden
          h-[46px]
          w-auto
          shrink-0
          items-center
          rounded-full
          border
          border-[#EAE7F4]
          bg-white
          p-[4px]
          shadow-[0_3px_14px_rgba(31,38,135,0.07)]
          lg:flex
        "
      >
        {/* =================================================
            DASHBOARD (ACTIVE / PRIMARY BUTTON)
           ================================================= */}
        <button
          type="button"
          onClick={() => onSelect(primary.id)}
          aria-current={activeId === primary.id ? 'page' : undefined}
          className={`
            flex
            h-[38px]
            items-center
            gap-[8px]
            rounded-full
            px-[14px]
            transition-all
            duration-200

            ${
              activeId === primary.id
                ? `
                  bg-[linear-gradient(135deg,#744FF6_0%,#6028F4_100%)]
                  text-white
                  shadow-[0_4px_14px_rgba(92,36,255,0.3)]
                `
                : `
                  text-[#232C2B]
                  hover:bg-black/[0.04]
                `
            }
          `}
        >
          {/* Dashboard Icon Box */}
          <span
            className={`
              flex
              size-[24px]
              shrink-0
              items-center
              justify-center
              rounded-[7px]

              ${
                activeId === primary.id
                  ? 'bg-white text-[#6840F3] shadow-sm'
                  : 'bg-[#F0EDFF] text-[#6840F3]'
              }
            `}
          >
            <LayoutGrid
              className="size-[13px]"
              strokeWidth={2.4}
            />
          </span>

          {/* Dashboard Label */}
          <span
            className="
              font-nav
              text-[12px]
              leading-[15px]
              font-bold
              tracking-[-0.01em]
              whitespace-nowrap
            "
          >
            {primary.label}
          </span>
        </button>

        {/* =================================================
            OTHER NAV ITEMS
           ================================================= */}
        <ul
          className="
            flex
            h-full
            items-center
            gap-[24px]
            px-[18px]
            xl:gap-[28px]
          "
        >
          {rest.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    font-nav
                    text-[12px]
                    leading-[16px]
                    font-medium
                    whitespace-nowrap
                    transition-colors
                    duration-150

                    ${
                      isActive
                        ? 'font-bold text-[#6028F4]'
                        : 'text-[#232C2B] hover:text-[#6028F4]'
                    }
                  `}
                >
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}

/* =============================================================
   MOBILE NAVIGATION PANEL
   ============================================================= */

interface MobileNavigationPanelProps {
  items: NavItem[]
  activeId: string
  onSelect: (id: string) => void
  open: boolean
  onClose?: () => void
}

export function MobileNavigationPanel({
  items,
  activeId,
  onSelect,
  open,
  onClose,
}: MobileNavigationPanelProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && open && onClose) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Box */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile Navigation"
        className="
          relative
          mx-4
          mt-16
          rounded-2xl
          border
          border-black/[0.08]
          bg-white
          p-3
          shadow-[0_12px_36px_rgba(31,38,135,0.12)]
        "
      >
        <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-ink-soft border-b border-gray-100">
          Navigation
        </div>
        <ul className="mt-1 flex flex-col gap-1">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                aria-current={activeId === item.id ? 'page' : undefined}
                className={`
                  w-full
                  rounded-xl
                  px-4
                  py-2.5
                  text-left
                  font-nav
                  text-[13px]
                  font-semibold
                  transition
                  flex
                  items-center
                  justify-between

                  ${
                    activeId === item.id
                      ? 'bg-[#6330F2]/10 text-[#6330F2] font-bold'
                      : 'text-ink-nav hover:bg-black/[0.03]'
                  }
                `}
              >
                <span>{item.label}</span>
                {activeId === item.id && (
                  <span className="size-2 rounded-full bg-[#6330F2]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}