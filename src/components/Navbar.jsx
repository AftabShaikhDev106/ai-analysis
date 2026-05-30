import React from 'react'

const Navbar = () => {
  return (
    <nav className='w-full bg-brand-light border-b border-neutral-200/40 sticky top-0 z-50 py-4 sm:py-5 px-3 sm:px-6 lg:px-8 transition-all duration-300'>
      <div className='max-w-7xl mx-auto flex items-center justify-between gap-2'>
        
        
        <div className='flex items-center gap-2 sm:gap-3.5 select-none shrink-0'>
          <h1 className='text-3xl sm:text-4xl md:text-[42px] font-black tracking-tight text-neutral-900 leading-none'>ISA</h1>
          <div className='flex flex-col justify-center leading-tight'>
            <span className='text-[10px] sm:text-xs md:text-sm font-bold text-neutral-800 tracking-wider sm:tracking-widest uppercase'>Media Group</span>
            <span className='text-[8px] sm:text-[10px] md:text-xs font-semibold text-neutral-400 tracking-widest sm:tracking-[0.18em] uppercase mt-0.5'>Copenhagen | Dubai</span>
          </div>
        </div>

        
        <div className='flex items-center gap-2 sm:gap-3 select-none shrink-0'>
          
          <div className='relative flex items-center justify-center text-brand-gold shrink-0'>
            <span className='text-3xl sm:text-4xl md:text-[42px] font-black text-brand-gold tracking-tight relative -top-0.5'>25+</span>
          </div>

          <div className='hidden min-[400px]:flex flex-col justify-center leading-tight border-l border-neutral-200 pl-2 sm:pl-3'>
            <span className='text-[9px] sm:text-xs font-bold text-neutral-800 tracking-wider uppercase'>Years of Digital</span>
            <span className='text-[9px] sm:text-xs font-bold text-neutral-800 tracking-wider uppercase mt-0.5'>Growth Expertise</span>
          </div>
        </div>

      </div>
    </nav>
  )
}

export default Navbar