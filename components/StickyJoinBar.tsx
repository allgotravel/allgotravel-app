'use client'

import { useEffect, useState } from 'react'

// Barra fija solo en celular (mismo patrón de las páginas de producto): aparece mientras el formulario no se ve.
export default function StickyJoinBar({ en, price }: { en: boolean; price: number }) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const el = document.getElementById('lista')
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (!show) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-black/5 bg-white/95 px-4 py-3 shadow-[0_-6px_20px_rgba(0,0,0,.12)] backdrop-blur sm:hidden">
      <div className="leading-tight">
        <p className="text-[11px] font-bold uppercase tracking-wide text-gray-500">{en ? 'Founding price' : 'Precio de fundadora'}</p>
        <p className="text-lg font-extrabold text-[#0A4F57]">${price}<span className="text-xs font-semibold text-gray-500">{en ? '/month' : '/mes'}</span></p>
      </div>
      <a href="#lista" className="rounded-full px-6 py-3 text-sm font-extrabold" style={{ backgroundColor: '#F5A628', color: '#3a2400', boxShadow: '0 6px 20px rgba(245,166,40,.4)' }}>
        {en ? 'Join the list' : 'Apuntarme'}
      </a>
    </div>
  )
}
