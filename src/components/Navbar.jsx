import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar({ onBook }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['Home', 'home'],
    ['About', 'about'],
    ['Services', 'services'],
    ['Gallery', 'gallery'],
    ['Contact', 'contact'],
  ]

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled ? 'border-b border-[#f0e4df] bg-[#fffaf8]/95 shadow-[0_4px_24px_rgba(48,39,37,.04)] backdrop-blur-md' : 'bg-[#fffaf8]/90 backdrop-blur-sm'}`}>
      <nav className="container-shell flex h-20 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" aria-label="Iconic home">
          <img
            src="/Logo.png"
            alt="Iconic The Family Saloon"
            className="h-14 w-14 rounded-full object-cover"
          />
          <span className="hidden sm:block">
            <strong className="brand-wordmark block text-xl leading-none">ICONIC</strong>
            <small className="mt-1 block text-[8px] tracking-[.32em] text-[#82736e]">THE FAMILY SALOON</small>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm font-medium text-[#82736e] transition hover:text-[#302725]">{label}</a>
          ))}
          <button type="button" className="btn-primary min-h-11! px-5! py-2.5!" onClick={onBook}>Book Appointment</button>
        </div>

        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-[#f0e4df] bg-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#f0e4df] bg-[#fffaf8] px-4 pb-5 pt-3 lg:hidden">
          <div className="container-shell flex flex-col">
            {links.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-[#f0e4df] py-3.5 text-sm font-medium">{label}</a>
            ))}
            <button type="button" className="btn-primary mt-4" onClick={() => { setOpen(false); onBook() }}>Book Appointment</button>
          </div>
        </div>
      )}
    </header>
  )
}
