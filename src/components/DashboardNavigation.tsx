import { LayoutGrid, Menu, X } from 'lucide-react'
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
          MOBILE NAV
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
            border-black/[0.05]
            bg-white
            text-ink-nav
            shadow-[0_2px_10px_rgba(31,38,135,0.06)]
            transition
            hover:bg-gray-50
          "
        >
          {mobileMenuOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>

        <span
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-[#7654F6]
            to-[#6330F2]
            px-3
            py-2
            text-white
          "
        >
          <LayoutGrid
            className="size-4"
            strokeWidth={2.3}
          />

          <span className="font-nav text-[13px] font-bold">
            {primary.label}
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
          h-[43px]
          w-[500px]
          shrink-0
          items-center
          rounded-[24px]
          border
          border-[#E9E7F2]
          bg-white
          px-[5px]
          shadow-[0_3px_14px_rgba(31,38,135,0.07)]
          lg:flex
        "
      >
        {/* =================================================
            DASHBOARD
           ================================================= */}
        <button
          type="button"
          onClick={() => onSelect(primary.id)}
          aria-current={
            activeId === primary.id
              ? 'page'
              : undefined
          }
          className={`
            flex
            h-[35px]
            items-center
            gap-[7px]
            rounded-[18px]
            px-[10px]
            transition-all
            duration-200

            ${
              activeId === primary.id
                ? `
                  bg-gradient-to-r
                  from-[#7654F6]
                  to-[#6330F2]
                  text-white
                  shadow-[0_4px_12px_rgba(92,36,255,0.28)]
                `
                : `
                  text-[#111111]
                  hover:bg-black/[0.03]
                `
            }
          `}
        >
          {/* Dashboard Icon */}
          <span
            className={`
              flex
              size-[25px]
              shrink-0
              items-center
              justify-center
              rounded-[8px]

              ${
                activeId === primary.id
                  ? 'bg-white text-[#6840F3]'
                  : 'bg-[#F0EDFF] text-[#6840F3]'
              }
            `}
          >
            <LayoutGrid
              className="size-[14px]"
              strokeWidth={2.3}
            />
          </span>

          {/* Dashboard Label */}
          <span
            className="
              font-nav
              text-[11px]
              leading-[14px]
              font-bold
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
            gap-[29px]
            px-[18px]
          "
        >
          {rest.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                aria-current={
                  activeId === item.id
                    ? 'page'
                    : undefined
                }
                className={`
                  font-nav
                  text-[11px]
                  leading-[14px]
                  font-semibold
                  whitespace-nowrap
                  transition-colors
                  duration-150

                  ${
                    activeId === item.id
                      ? 'text-[#6330F2]'
                      : 'text-[#111111] hover:text-[#6330F2]'
                  }
                `}
              >
                {item.label}
              </button>
            </li>
          ))}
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
}

export function MobileNavigationPanel({
  items,
  activeId,
  onSelect,
  open,
}: MobileNavigationPanelProps) {
  if (!open) return null

  return (
    <nav
      id="mobile-navigation"
      aria-label="Main"
      className="
        mt-3
        rounded-2xl
        border
        border-black/[0.05]
        bg-white
        p-2
        shadow-[0_10px_30px_rgba(31,38,135,0.08)]
        lg:hidden
      "
    >
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={
                activeId === item.id
                  ? 'page'
                  : undefined
              }
              className={`
                w-full
                rounded-xl
                px-4
                py-3
                text-left
                font-nav
                text-[14px]
                font-semibold
                transition

                ${
                  activeId === item.id
                    ? 'bg-[#6330F2]/10 text-[#6330F2]'
                    : 'text-ink-nav hover:bg-black/[0.03]'
                }
              `}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}