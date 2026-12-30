import { useEffect, useState } from 'react'
import { Check, LoaderCircle, MessageCircle, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { serviceGroups } from '../data/services'

const initialForm = {
  customerName: '',
  phone: '',
  category: 'Men',
  service: '',
  appointmentDate: '',
  appointmentTime: '',
  message: '',
}
const today = new Date().toLocaleDateString('en-CA')

export default function BookingModal({ open, onClose }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const services = serviceGroups[form.category] || []

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value,
      ...(name === 'category' ? { service: '' } : {}),
    }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.customerName.trim()) next.customerName = 'Please enter your name.'
    if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, ''))) next.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (!form.service) next.service = 'Please select a service.'
    if (!form.appointmentDate) next.appointmentDate = 'Please select a date.'
    else if (form.appointmentDate < today) next.appointmentDate = 'Date cannot be in the past.'
    if (!form.appointmentTime) next.appointmentTime = 'Please select a preferred time.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submitOnline = async (event) => {
    event.preventDefault()
    if (!validate()) return
    setLoading(true)
    setSuccess(null)

    const bookingReference = `IFS-${Date.now().toString().slice(-8)}`
    try {
      if (!supabase) throw new Error('Online booking is not configured yet. Please use WhatsApp booking.')
      const { error } = await supabase.from('appointments').insert({
        booking_reference: bookingReference,
        customer_name: form.customerName.trim(),
        phone: form.phone.trim(),
        category: form.category,
        service: form.service,
        appointment_date: form.appointmentDate,
        appointment_time: form.appointmentTime,
        message: form.message.trim() || null,
        status: 'pending',
      })
      if (error) throw error
      setSuccess({ reference: bookingReference })
    } catch (error) {
      setErrors({ submit: error.message || 'We could not save your request. Please try WhatsApp booking.' })
    } finally {
      setLoading(false)
    }
  }

  const openWhatsApp = () => {
    if (!validate()) return
    const message = [
      'Hello Iconic The Family Saloon!',
      'I would like to request an appointment.',
      '',
      `Name: ${form.customerName}`,
      `Phone: ${form.phone}`,
      `Category: ${form.category}`,
      `Service: ${form.service}`,
      `Date: ${form.appointmentDate}`,
      `Preferred time: ${form.appointmentTime}`,
      `Message: ${form.message || 'None'}`,
    ].join('\n')
    window.open(`https://wa.me/917670947039?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#302725]/45 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="card-shadow max-h-[94vh] w-full overflow-y-auto rounded-t-[28px] bg-white sm:max-w-2xl sm:rounded-[28px]">
        {success ? (
          <div className="px-6 py-12 text-center sm:px-12">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#f4e7e4] text-[#bd8585]"><Check size={30} /></div>
            <h2 id="booking-title" className="mt-5 text-4xl font-semibold">Request Received</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#82736e]">Your booking request has been submitted as pending. The salon may contact you to confirm availability.</p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#f0e4df] bg-[#fffaf8] px-5 py-4">
              <small className="block text-[11px] uppercase tracking-[.18em] text-[#82736e]">Booking reference</small>
              <strong className="mt-1 block text-lg">{success.reference}</strong>
            </div>
            <button type="button" className="btn-primary mt-7" onClick={onClose}>Done</button>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between border-b border-[#f0e4df] px-5 py-5 sm:px-8">
              <div>
                <p className="eyebrow">Appointment</p>
                <h2 id="booking-title" className="mt-1 text-3xl font-semibold sm:text-4xl">Book your visit</h2>
              </div>
              <button type="button" onClick={onClose} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#f0e4df]" aria-label="Close booking modal"><X size={18} /></button>
            </div>

            <form className="grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-8" onSubmit={submitOnline} noValidate>
              {[
                ['Customer Name', 'customerName', 'text', 'Your full name'],
                ['Phone Number', 'phone', 'tel', '+91-XXXXX-XXXXX'],
              ].map(([label, name, type, placeholder]) => (
                <label key={name} className="text-sm font-semibold">
                  {label} <span className="text-[#bd8585]">*</span>
                  <input name={name} type={type} value={form[name]} onChange={update} placeholder={placeholder} className="mt-2 h-12 w-full rounded-xl border border-[#f0e4df] px-4 outline-none transition focus:border-[#d5a2a0] focus:ring-2 focus:ring-[#d5a2a0]/15" />
                  {errors[name] && <span className="mt-1.5 block text-xs font-normal text-red-600">{errors[name]}</span>}
                </label>
              ))}

              <label className="text-sm font-semibold">Customer Category <span className="text-[#bd8585]">*</span>
                <select name="category" value={form.category} onChange={update} className="mt-2 h-12 w-full rounded-xl border border-[#f0e4df] bg-white px-4 outline-none focus:border-[#d5a2a0]">
                  <option>Men</option><option>Women</option><option>Kids</option>
                </select>
              </label>

              <label className="text-sm font-semibold">Select Service <span className="text-[#bd8585]">*</span>
                <select name="service" value={form.service} onChange={update} className="mt-2 h-12 w-full rounded-xl border border-[#f0e4df] bg-white px-4 outline-none focus:border-[#d5a2a0]">
                  <option value="">Choose a service</option>
                  {services.map((service) => <option key={service} value={service}>{service}</option>)}
                </select>
                {errors.service && <span className="mt-1.5 block text-xs font-normal text-red-600">{errors.service}</span>}
              </label>

              <label className="text-sm font-semibold">Appointment Date <span className="text-[#bd8585]">*</span>
                <input name="appointmentDate" type="date" min={today} value={form.appointmentDate} onChange={update} className="mt-2 h-12 w-full rounded-xl border border-[#f0e4df] px-4 outline-none focus:border-[#d5a2a0]" />
                {errors.appointmentDate && <span className="mt-1.5 block text-xs font-normal text-red-600">{errors.appointmentDate}</span>}
              </label>

              <label className="text-sm font-semibold">Preferred Time <span className="text-[#bd8585]">*</span>
                <input name="appointmentTime" type="time" value={form.appointmentTime} onChange={update} className="mt-2 h-12 w-full rounded-xl border border-[#f0e4df] px-4 outline-none focus:border-[#d5a2a0]" />
                {errors.appointmentTime && <span className="mt-1.5 block text-xs font-normal text-red-600">{errors.appointmentTime}</span>}
              </label>

              <label className="text-sm font-semibold sm:col-span-2">Additional Message
                <textarea name="message" rows="3" value={form.message} onChange={update} placeholder="Anything else we should know?" className="mt-2 w-full resize-none rounded-xl border border-[#f0e4df] px-4 py-3 outline-none focus:border-[#d5a2a0]" />
              </label>

              {errors.submit && <p className="sm:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{errors.submit}</p>}

              <div className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                <button type="submit" disabled={loading} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? <><LoaderCircle size={18} className="animate-spin" /> Saving...</> : 'Submit Booking Request'}
                </button>
                <button type="button" onClick={openWhatsApp} className="btn-outline border-[#b8cfaa]! text-[#527146]!">
                  <MessageCircle size={18} /> Book via WhatsApp
                </button>
              </div>
              <p className="text-center text-xs leading-5 text-[#82736e] sm:col-span-2">Appointments are requests until confirmed by the salon.</p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
