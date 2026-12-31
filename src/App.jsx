import { useState } from 'react'
import {
  ArrowRight, Award, CalendarDays, Heart, MapPin,
  Phone, Scissors, ShieldCheck, Sparkles, Users, WandSparkles,
} from 'lucide-react'
import Navbar from './components/Navbar'
import BookingModal from './components/BookingModal'
import { serviceGroups } from './data/services'

const imageParams = '?auto=format&fit=crop&w=1200&q=82'
const currentYear = new Date().getFullYear()

const galleryImages = [
  { src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4tAIo6O9oUgFH1pOwnVU-903bP9QMR2pvk4F9wLZoSy-ucP2cEnNjgZDQIljNpuPr1OW2rRjQuXHlIWH1krg4yLVlp5pmEGRIGiXXaBlnzovh0zCGZsnt7HRKVm-yomFcH-hM=s1600', alt: 'Salon interior with styling stations', label: 'Salon Interior' },
  { src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7mFCfECdiygQ3kxpK-iOFKblHVGoqlYgtdhDj4jlYHwyRFH5rJf6IyG6fgjRqlpoEfdlSeJv2LRef-Hlu0ECxi_MO-OuQGp6BOW0dTOrCTjza5dW7W2xG6qebGLMIcrJiowWoUvHjeXylf=s1600', alt: 'Long layered hairstyle', label: 'Hair Styling' },
  { src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6aTB0xKA9Hk4rDUHOkTJRFPkMPNnwe-QDAUhuBbZwT69jpqcPREmDn9mhWDNBx-LLiR2dfqbl23VtcXA2V8ey6DvLwEBgptSXcKhYzZ_0B-ietC6tJlZ-NDt_-O5iCU8VVg7I7wQ=s1600', alt: 'Salon styling area', label: 'Salon Space' },
  { src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5DjmYnyIMnsMjBDw56d5T67oWfvPHUbHlNKIfdGA1v7S7Fp9wbzbBZS9MW2pKPvDANC9-cC20RmjOEivee-Vk4kGgha3Bi4RF9nHUyte0oM1F7-94udhvJHo_DSjL_bwHNm6EMmB4Z-hf0=s1600', alt: 'Hair styling inspiration collage', label: 'Style Inspiration' },
  { src: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7eMm70t0DNNzaxiHmxdzar4ebsjD0fEah7ThyyAW15Q5Uf2NB7q0dgN7PDNUTZ7NHTBH7NCYFVSoNPFx2JGsALDbDblZ8qJJf8jLOUKbW_x2Gj6HDh4eZPwxT488VNweHgULMzGQ=s1600', alt: 'Salon facial care equipment', label: 'Beauty Care' },
]

function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('Men')
  const [lightbox, setLightbox] = useState(null)

  return (
    <>
      <Navbar onBook={() => setBookingOpen(true)} />

      <main>
        <section id="home" className="overflow-hidden pt-20">
          <div className="container-shell grid min-h-[680px] items-center gap-10 py-14 lg:grid-cols-[.92fr_1.08fr] lg:py-16">
            <div className="relative z-10 max-w-xl">
              <p className="eyebrow">Yendada · Visakhapatnam</p>
              <h1 className="mt-5 text-[clamp(52px,7vw,82px)] leading-[.88] font-semibold tracking-[-.035em]">
                Feel Beautiful.<br />
                <span className="text-[#bd8585]">Look Confident.</span><br />
                Be Iconic.
              </h1>
              <p className="mt-7 max-w-lg text-base leading-8 text-[#82736e]">Experience exceptional beauty, grooming, and styling services for the entire family. Discover your style with our expert care.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn-primary" onClick={() => setBookingOpen(true)}>Book Your Appointment <ArrowRight size={17} /></button>
                <a href="#services" className="btn-outline">Explore Services</a>
              </div>
            </div>

            <div className="relative min-h-[430px] lg:min-h-[590px]">
              <div className="absolute inset-[8%_-12%_-4%_8%] rounded-[220px_220px_28px_28px] bg-[#d5a2a0]/25" />
              <img
                src={`https://images.unsplash.com/photo-1562322140-8baeececf3df${imageParams}`}
                alt="Elegant salon hairstyle and beauty care"
                className="absolute bottom-0 right-0 h-[92%] w-[88%] rounded-[220px_220px_28px_28px] object-cover object-center card-shadow"
                fetchPriority="high"
              />
              <div className="absolute bottom-7 left-0 max-w-[210px] rounded-2xl border border-white/70 bg-white/95 p-4 card-shadow backdrop-blur-md sm:left-[-18px]">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f4e7e4] text-[#bd8585]"><Sparkles size={18} /></div>
                  <div><strong className="serif block text-xl leading-none">Family Care</strong><span className="mt-1 block text-[11px] text-[#82736e]">Style for every generation</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section-padding bg-white">
          <div className="container-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="relative">
              <img src="https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4tAIo6O9oUgFH1pOwnVU-903bP9QMR2pvk4F9wLZoSy-ucP2cEnNjgZDQIljNpuPr1OW2rRjQuXHlIWH1krg4yLVlp5pmEGRIGiXXaBlnzovh0zCGZsnt7HRKVm-yomFcH-hM=s1360-w1360-h1020-rw" alt="Stylists providing professional salon care" className="h-[520px] w-full rounded-[28px] object-cover" loading="lazy" />
              <div className="absolute bottom-5 right-5 grid h-28 w-28 place-items-center rounded-full border-[8px] border-white bg-[#d5a2a0] text-center text-white shadow-xl sm:h-36 sm:w-36">
                <span className="serif text-xl leading-5 sm:text-2xl">Beauty<br />& Care</span>
              </div>
            </div>
            <div>
              <p className="eyebrow">Our Philosophy</p>
              <h2 className="mt-4 text-[clamp(44px,5vw,66px)] leading-[.95] font-semibold">Beauty Meets<br /><span className="text-[#bd8585]">Expertise</span></h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-[#82736e]">At Iconic The Family Saloon, we believe everyone deserves to look and feel their best. We bring together professional styling, quality care, and a welcoming atmosphere to deliver an exceptional salon experience for the entire family.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  [Scissors, 'Quality Service'],
                  [Award, 'Experienced Care'],
                  [Users, 'Family-Friendly'],
                  [Heart, 'Customer Satisfaction'],
                ].map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-3 rounded-2xl border border-[#f0e4df] p-4">
                    <Icon size={20} className="text-[#bd8585]" />
                    <strong className="text-sm">{label}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section-padding">
          <div className="container-shell">
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Our Services</p>
              <h2 className="mt-4 text-[clamp(44px,5vw,64px)] leading-none font-semibold">Care for Every Style</h2>
            </div>

            <div className="mx-auto mt-8 flex w-fit max-w-full overflow-x-auto rounded-full border border-[#f0e4df] bg-white p-1.5">
              {Object.keys(serviceGroups).map((category) => (
                <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`min-w-[96px] rounded-full px-5 py-3 text-sm font-semibold transition ${activeCategory === category ? 'bg-[#302725] text-white' : 'text-[#82736e] hover:text-[#302725]'}`}>{category}</button>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {serviceGroups[activeCategory].map((service) => (
                <button key={service} type="button" onClick={() => setBookingOpen(true)} className="group flex min-h-20 items-center justify-between rounded-2xl border border-[#f0e4df] bg-white px-5 text-left transition hover:-translate-y-1 hover:border-[#d5a2a0] hover:shadow-[0_14px_35px_rgba(72,51,46,.07)]">
                  <span className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#fff4f1] text-[#bd8585]"><Scissors size={16} /></span><strong className="text-sm">{service}</strong></span>
                  <ArrowRight size={16} className="text-[#d5a2a0] transition group-hover:translate-x-1" />
                </button>
              ))}
            </div>
            <div className="mt-10 text-center"><button type="button" className="btn-primary" onClick={() => setBookingOpen(true)}>Book an Appointment <CalendarDays size={17} /></button></div>
          </div>
        </section>

        <section id="gallery" className="section-padding bg-white">
          <div className="container-shell">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div><p className="eyebrow">Gallery</p><h2 className="mt-3 text-[clamp(44px,5vw,64px)] leading-none font-semibold">The Style Edit</h2></div>
              <p className="max-w-sm text-sm leading-7 text-[#82736e]">Styling inspiration across cuts, colour, beard care, and beauty treatments.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <button key={image.src} type="button" onClick={() => setLightbox(image)} className={`group relative overflow-hidden rounded-[22px] text-left ${index === 0 || index === 5 ? 'sm:row-span-2' : ''}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" className={`w-full object-cover transition duration-500 group-hover:scale-[1.03] ${index === 0 ? 'h-[280px] sm:h-[576px]' : 'h-[280px]'}`} />
                  <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-white/95 px-4 py-3 text-sm font-semibold opacity-100 backdrop-blur-sm sm:translate-y-3 sm:opacity-0 sm:transition sm:group-hover:translate-y-0 sm:group-hover:opacity-100">{image.label}<ArrowRight size={16} /></span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-shell">
            <div className="mx-auto max-w-2xl text-center"><p className="eyebrow">Why Choose Us</p><h2 className="mt-4 text-[clamp(44px,5vw,64px)] leading-none font-semibold">The Iconic Experience</h2></div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                [Scissors, 'Professional Care', 'Thoughtful service focused on your style and comfort.'],
                [Users, 'Family-Friendly', 'A welcoming approach for every member of the family.'],
                [Sparkles, 'Quality Products', 'Care choices selected to support quality beauty routines.'],
                [WandSparkles, 'Modern Styling', 'Fresh cuts and styling for contemporary personal looks.'],
                [ShieldCheck, 'Comfortable Experience', 'A relaxed space for a calm, attentive visit.'],
                [Heart, 'Personalized Attention', 'Service shaped around your preferences and needs.'],
              ].map(([Icon, title, text]) => (
                <article key={title} className="rounded-[22px] border border-[#f0e4df] bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(72,51,46,.07)]">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-[#fff4f1] text-[#bd8585]"><Icon size={21} /></div>
                  <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#82736e]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding bg-[#302725] text-white">
          <div className="container-shell grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="eyebrow text-[#d5a2a0]">Visit Us</p>
              <h2 className="mt-4 text-[clamp(44px,5vw,64px)] leading-none font-semibold">Let’s get you<br />looking iconic.</h2>
              <div className="mt-8 space-y-5">
                <a href="tel:+917670947039" className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><Phone size={18} /></span><span><small className="block text-xs text-white/60">Call Us</small><strong>+91 76709 47039</strong></span></a>
                <div className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full bg-white/10"><MapPin size={18} /></span><span><small className="block text-xs text-white/60">Address</small><strong>Q9G7+7G Yendada, Visakhapatnam, AP 530045</strong></span></div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="tel:+917670947039" className="btn-primary btn-contact-call">Call Now</a>
                <a href="https://wa.me/917670947039" target="_blank" rel="noreferrer" className="btn-outline border-white/20 bg-transparent text-white">WhatsApp</a>
                <a href="https://maps.app.goo.gl/MYFMJeiEf5pJdp1q9" target="_blank" rel="noreferrer" className="btn-outline border-white/20 bg-transparent text-white">Get Directions</a>
              </div>
            </div>
            <div className="overflow-hidden rounded-[24px] bg-white/10 p-2">
              <iframe title="Iconic The Family Saloon location" src="https://www.google.com/maps?q=Q9G7%2B7G%20Yendada%2C%20Visakhapatnam%2C%20AP%20530045&output=embed" className="h-[420px] w-full rounded-[18px] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#f0e4df] bg-[#fffaf8] py-10">
        <div className="container-shell">
          <div className="grid gap-8 md:grid-cols-[1.4fr_.6fr_.8fr]">
            <div>
              <img src="/Logo.png" alt="Iconic The Family Saloon" className="h-20 w-20 rounded-full object-cover" />
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#82736e]">Professional grooming, hairstyling, beauty, and personal care for the entire family.</p>
            </div>
            <div><strong className="text-sm">Explore</strong><div className="mt-3 flex flex-col gap-2 text-sm text-[#82736e]"><a href="#about">About</a><a href="#services">Services</a><a href="#gallery">Gallery</a></div></div>
            <div><strong className="text-sm">Contact</strong><div className="mt-3 flex flex-col gap-2 text-sm text-[#82736e]"><a href="tel:+917670947039">+91 76709 47039</a><a href="https://wa.me/917670947039" target="_blank" rel="noreferrer">WhatsApp</a><span>Q9G7+7G Yendada, Visakhapatnam, AP 530045</span></div></div>
          </div>
          <div className="mt-8 flex flex-col gap-2 border-t border-[#f0e4df] pt-6 text-xs text-[#82736e] sm:flex-row sm:justify-between"><span>© {currentYear} Iconic The Family Saloon.</span><span>All rights reserved.</span></div>
        </div>
      </footer>

      {bookingOpen && <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />}

      {lightbox && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-[#302725]/85 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button type="button" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-[#302725]" onClick={() => setLightbox(null)} aria-label="Close image preview">×</button>
          <img src={lightbox.src.replace('&w=1200', '&w=1800')} alt={lightbox.alt} className="max-h-[82vh] max-w-[92vw] rounded-2xl object-contain" />
        </div>
      )}
    </>
  )
}

export default App
