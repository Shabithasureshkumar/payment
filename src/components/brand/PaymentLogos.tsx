/**
 * Inline SVG payment-provider marks.
 *
 * They are drawn locally rather than fetched so the screen never depends on a
 * remote asset (and never renders a broken image).
 */

interface LogoProps {
  className?: string
}

export function VisaLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 48 16" className={className} role="img" aria-label="Visa">
      <text
        x="24"
        y="13"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="13"
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="-0.4"
        fill="#1A1F71"
      >
        VISA
      </text>
    </svg>
  )
}

export function MastercardLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 32 20" className={className} role="img" aria-label="Mastercard">
      <circle cx="12" cy="10" r="8" fill="#EB001B" />
      <circle cx="20" cy="10" r="8" fill="#F79E1B" />
      <path
        d="M16 3.9a8 8 0 0 0 0 12.2 8 8 0 0 0 0-12.2Z"
        fill="#FF5F00"
      />
    </svg>
  )
}

export function PaypalLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 24 28" className={className} role="img" aria-label="PayPal">
      <path
        d="M7.6 2h7.1c3.6 0 5.9 1.9 5.4 5.4-.5 3.8-3.2 5.7-6.9 5.7h-2.6c-.5 0-.9.4-1 .9L8.7 19H4.2z"
        fill="#253B80"
      />
      <path
        d="M10.4 9h6.1c3.3 0 5.3 1.8 4.8 5.1-.5 3.6-3.1 5.5-6.6 5.5h-2.4c-.5 0-.9.3-1 .8L10.4 26H6.1z"
        fill="#179BD7"
      />
    </svg>
  )
}

export function GooglePayLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 54 22" className={className} role="img" aria-label="Google Pay">
      <path
        d="M11.6 10.2v2.5h4c-.1.9-.5 1.7-1.1 2.2-.7.6-1.7 1-2.9 1a4.4 4.4 0 0 1 0-8.8c1.2 0 2.2.4 2.9 1.1l1.8-1.7A6.7 6.7 0 0 0 11.6 4a7 7 0 1 0 0 14c2 0 3.6-.7 4.8-1.9 1.2-1.2 1.6-2.9 1.6-4.3 0-.4 0-.9-.1-1.3z"
        fill="#4285F4"
      />
      <path
        d="M11.6 4a7 7 0 0 0-6.2 3.7l2.4 1.8a4.2 4.2 0 0 1 3.8-2.6c1.2 0 2.2.4 2.9 1.1l1.8-1.7A6.7 6.7 0 0 0 11.6 4"
        fill="#EA4335"
      />
      <path
        d="M4.6 11c0-.6.1-1.2.3-1.7L2.5 7.5a7 7 0 0 0 0 7l2.4-1.8c-.2-.5-.3-1.1-.3-1.7"
        fill="#FBBC04"
      />
      <path
        d="M11.6 18c2 0 3.6-.7 4.8-1.9l-2.3-1.8c-.6.4-1.4.7-2.5.7a4.2 4.2 0 0 1-3.8-2.6l-2.4 1.8A7 7 0 0 0 11.6 18"
        fill="#34A853"
      />
      <text
        x="22"
        y="16"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="13"
        fontWeight="600"
        fill="#5F6368"
      >
        Pay
      </text>
    </svg>
  )
}

export function PhonePeMark({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} role="img" aria-label="PhonePe">
      <circle cx="8" cy="8" r="8" fill="#5F259F" />
      <path
        d="M11.2 5.4c0-.3-.2-.5-.5-.5H9.4l-.3-.8a.9.9 0 0 0-.9-.6H7c-.2 0-.3.2-.3.4s.1.3.3.3h.5v1H5.3c-.3 0-.5.2-.5.5v.5c0 .3.2.5.5.5h.4v2.4c0 1 .5 1.6 1.4 1.6.3 0 .5 0 .8-.2v1c0 .3.2.5.5.5h.7c.3 0 .5-.2.5-.5V6.8h1.1c.3 0 .5-.2.5-.5zM8.4 10c-.2.1-.4.1-.5.1-.3 0-.5-.2-.5-.6V6.8h1z"
        fill="#FFFFFF"
      />
    </svg>
  )
}

export function PaytmLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 54 20" className={className} role="img" aria-label="Paytm">
      <text
        x="27"
        y="15"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="14"
        fontWeight="700"
      >
        <tspan fill="#00BAF2">pay</tspan>
        <tspan fill="#002970">tm</tspan>
      </text>
    </svg>
  )
}

export function BhimLogo({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 54 20" className={className} role="img" aria-label="BHIM UPI">
      <text
        x="24"
        y="15"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontSize="12"
        fontWeight="700"
        fontStyle="italic"
        letterSpacing="-0.3"
        fill="#22437B"
      >
        BHIM
      </text>
      <path d="M45 5h3l-3 10h-3z" fill="#F26522" />
      <path d="M49 5h3l-3 10h-3z" fill="#2AA24A" />
    </svg>
  )
}

export function UpiIcon({ className }: LogoProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} role="img" aria-hidden="true" fill="none">
      <rect
        x="2.5"
        y="4.5"
        width="19"
        height="15"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M9 9.5v3.2a3 3 0 0 0 6 0V9.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}
