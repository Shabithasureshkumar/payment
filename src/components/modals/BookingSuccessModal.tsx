import {
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Share2,
  Video,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { formatCurrency } from '../../data/paymentData'
import type { ConfirmedAppointment } from '../../types/payment'

interface BookingSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  appointment: ConfirmedAppointment | null
}

export function BookingSuccessModal({
  isOpen,
  onClose,
  appointment,
}: BookingSuccessModalProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen || !appointment) return null

  function handleCopyReference() {
    if (!appointment) return
    navigator.clipboard.writeText(appointment.referenceId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-[26px] border border-white/40 bg-white p-6 shadow-2xl transition-all sm:p-7">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confirmation dialog"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 transition"
        >
          <X className="size-4" />
        </button>

        {/* Header Icon & Title */}
        <div className="flex flex-col items-center text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-inner">
            <CheckCircle2 className="size-8 stroke-[2.5]" />
          </div>

          <h2
            id="success-modal-title"
            className="mt-4 font-heading text-xl font-bold text-ink sm:text-2xl"
          >
            Appointment Confirmed!
          </h2>
          <p className="mt-1 font-sans text-xs text-ink-soft sm:text-sm">
            Your consultation has been successfully booked and secured.
          </p>

          {/* Reference ID Pill */}
          <div className="mt-3 flex items-center gap-2 rounded-full border border-purple-100 bg-brand-tint/60 px-3.5 py-1.5 text-xs text-brand-violet">
            <span className="font-medium text-ink-label">Reference ID:</span>
            <span className="font-mono font-bold">{appointment.referenceId}</span>
            <button
              type="button"
              onClick={handleCopyReference}
              aria-label="Copy reference ID"
              className="ml-1 text-brand hover:opacity-80 transition"
            >
              <Copy className="size-3.5" />
            </button>
            {copied && (
              <span className="ml-1 text-[10px] font-bold text-emerald-600">Copied!</span>
            )}
          </div>
        </div>

        {/* Appointment Card Preview */}
        <div className="mt-5 rounded-2xl border border-gray-100 bg-gray-50/80 p-4">
          <div className="flex items-center gap-3">
            <img
              src={appointment.doctor.avatarUrl}
              alt={appointment.doctor.name}
              className="size-14 rounded-xl object-cover border border-white shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-heading text-sm font-bold text-ink truncate">
                  {appointment.doctor.name}
                </h3>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[8px] font-bold text-blue-700 uppercase">
                  {appointment.doctor.specialityBadge}
                </span>
              </div>
              <p className="font-sans text-xs text-ink-meta">{appointment.doctor.department}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-gray-200/60 pt-3">
            <div className="flex items-center gap-2 text-xs text-ink-body">
              <Calendar className="size-4 text-brand shrink-0" />
              <span className="font-medium">{appointment.date}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-ink-body">
              <Clock className="size-4 text-brand shrink-0" />
              <span className="font-medium">{appointment.time}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-ink-body">
              <Video className="size-4 text-brand shrink-0" />
              <span className="font-medium">{appointment.consultationType}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-ink-body">
              <span className="font-bold text-ink-label">Paid:</span>
              <span className="font-bold text-ink">{formatCurrency(appointment.totalPaid)}</span>
              {appointment.totalSaved > 0 && (
                <span className="rounded bg-emerald-100 px-1 py-0.5 text-[9px] font-bold text-emerald-700">
                  Saved {formatCurrency(appointment.totalSaved)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              alert('Video consultation room link will be active 10 minutes prior to your session.')
            }}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand font-sans text-xs font-bold text-white shadow-md hover:brightness-105 active:brightness-95 transition"
          >
            <Video className="size-4" />
            Join Video Room Preview
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                alert('Calendar event downloaded.')
              }}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white font-sans text-xs font-semibold text-ink-body hover:bg-gray-50 transition"
            >
              <Share2 className="size-3.5 text-ink-soft" />
              Add to Calendar
            </button>
            <button
              type="button"
              onClick={() => {
                window.print()
              }}
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white font-sans text-xs font-semibold text-ink-body hover:bg-gray-50 transition"
            >
              <Download className="size-3.5 text-ink-soft" />
              Download Receipt
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-1 text-center font-sans text-xs font-semibold text-ink-soft hover:text-ink hover:underline transition"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}
