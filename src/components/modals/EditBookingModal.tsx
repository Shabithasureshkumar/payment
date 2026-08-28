import { Calendar, Clock, Sparkles, Video, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Doctor } from '../../types/payment'

interface EditBookingModalProps {
  isOpen: boolean
  onClose: () => void
  doctor: Doctor
  onSave: (updates: Partial<Doctor>) => void
}

const dates = ['Today, Oct 24', 'Tomorrow, Oct 25', 'Sat, Oct 26', 'Mon, Oct 28']
const times = ['09:30 AM - 10:00 AM', '10:30 AM - 11:00 AM', '02:15 PM - 02:45 PM', '04:30 PM - 05:00 PM']
const consultationTypes = ['Video Consultation', 'In-Person Consultation']

export function EditBookingModal({ isOpen, onClose, doctor, onSave }: EditBookingModalProps) {
  const [selectedDate, setSelectedDate] = useState(doctor.appointmentDate ?? 'Today, Oct 24')
  const [selectedTime, setSelectedTime] = useState(doctor.appointmentTime ?? '10:30 AM - 11:00 AM')
  const [consultationType, setConsultationType] = useState(doctor.consultationType)

  useEffect(() => {
    if (isOpen) {
      setSelectedDate(doctor.appointmentDate ?? 'Today, Oct 24')
      setSelectedTime(doctor.appointmentTime ?? '10:30 AM - 11:00 AM')
      setConsultationType(doctor.consultationType)
    }
  }, [isOpen, doctor])

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({
      appointmentDate: selectedDate,
      appointmentTime: selectedTime,
      consultationType,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-booking-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-[24px] border border-brand-line/40 bg-white p-6 shadow-2xl transition-all">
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
            <Calendar className="size-5" />
          </div>
          <div>
            <h2 id="edit-booking-title" className="font-heading text-lg font-bold text-ink">
              Edit Booking Details
            </h2>
            <p className="font-sans text-xs text-ink-soft">
              Modify your appointment schedule and mode
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          {/* Consultation Type */}
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-wider text-ink-label mb-2">
              Consultation Mode
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {consultationTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setConsultationType(type)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                    consultationType === type
                      ? 'border-brand bg-brand-tint text-brand shadow-sm'
                      : 'border-gray-200 bg-gray-50 text-ink-body hover:bg-gray-100'
                  }`}
                >
                  <Video className="size-3.5" />
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-wider text-ink-label mb-2">
              Select Date
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {dates.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={`rounded-xl border p-2 text-center text-xs font-medium transition ${
                    selectedDate === d
                      ? 'border-brand bg-brand-tint text-brand font-semibold shadow-sm'
                      : 'border-gray-200 bg-gray-50 text-ink-body hover:bg-gray-100'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slot Picker */}
          <div>
            <label className="block font-sans text-xs font-bold uppercase tracking-wider text-ink-label mb-2">
              Available Time Slots
            </label>
            <div className="grid grid-cols-2 gap-2">
              {times.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTime(t)}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border p-2.5 text-xs transition ${
                    selectedTime === t
                      ? 'border-brand bg-brand-tint text-brand font-semibold shadow-sm'
                      : 'border-gray-200 bg-gray-50 text-ink-body hover:bg-gray-100'
                  }`}
                >
                  <Clock className="size-3.5 opacity-70" />
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* AI Note */}
          <div className="flex items-center gap-2 rounded-xl bg-purple-50 p-3 text-xs text-brand-violet border border-purple-100">
            <Sparkles className="size-4 shrink-0 text-brand" />
            <span>AI Assistant will confirm doctor availability and sync your calendar.</span>
          </div>

          {/* Buttons */}
          <div className="mt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2.5 font-sans text-xs font-semibold text-ink-soft hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-brand px-5 py-2.5 font-sans text-xs font-bold text-white shadow-md hover:brightness-105 active:brightness-95 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
