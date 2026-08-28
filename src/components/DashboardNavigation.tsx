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
          MOBILE HAMBURGER ONLY (No Dashboard pill or inline items)
         ===================================================== */}
      <div className="flex items-center lg:hidden">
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
            size-9
            items-center
            justify-center
            rounded-full
            border
            border-black/[0.08]
            bg-white
            text-ink-nav
            shadow-sm
            transition
            hover:bg-gray-50
            active:scale-95
            sm:size-10
          "
        >
          {mobileMenuOpen ? (
            <X className="size-4 sm:size-5" />
          ) : (
            <Menu className="size-4 sm:size-5" />
          )}
        </button>
      </div>

      {/* =====================================================
          DESKTOP NAV (Visible on lg and larger)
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
   MOBILE NAVIGATION PANEL (DRAWER)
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
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide / Drop Drawer */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile Navigation"
        className="
          relative
          mx-3.5
          mt-16
          overflow-hidden
          rounded-[22px]
          border
          border-brand-line/50
          bg-white
          p-4
          shadow-[0_16px_40px_rgba(31,38,135,0.15)]
          sm:mx-6
        "
      >
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-ink-label">
            Menu Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex size-7 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <ul className="mt-3 flex flex-col gap-1.5">
          {items.map((item) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`
                    w-full
                    rounded-xl
                    px-4
                    py-3
                    text-left
                    font-nav
                    text-[13.5px]
                    transition-all
                    flex
                    items-center
                    justify-between

                    ${
                      isActive
                        ? 'bg-[linear-gradient(135deg,#744FF6_0%,#6028F4_100%)] font-bold text-white shadow-sm'
                        : 'font-semibold text-ink-nav hover:bg-gray-50'
                    }
                  `}
                >
                  <span className="flex items-center gap-2.5">
                    {item.id === 'dashboard' && (
                      <LayoutGrid className="size-4" strokeWidth={2.2} />
                    )}
                    <span>{item.label}</span>
                  </span>

                  {isActive && (
                    <span className="size-2 rounded-full bg-white shadow-xs" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}