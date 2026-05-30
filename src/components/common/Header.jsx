import React from 'react'

const Header = ({text}) => {
  return (
    <div className='w-full bg-brand-light border-b border-neutral-200/40 sticky top-0 z-50 py-4 sm:py-5 px-3 sm:px-6 lg:px-8 transition-all duration-300'>
        <h4 className='text-[10px] sm:text-xs md:text-sm font-bold text-brand-gold tracking-wider sm:tracking-widest uppercase'>{text}</h4>
    </div>
  )
}

export default Header