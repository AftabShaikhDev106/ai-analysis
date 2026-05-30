import React from 'react'

const FeatureCard = ({icon: Icon, title}) => {
  return (
    <div className='flex flex-col items-center gap-5 text-center py-3 px-2 transition-all duration-300 hover:scale-[1.03] group'>
        {Icon && (
          <div className=" flex items-center justify-center">
            <Icon className="w-10 h-10 text-neutral-900 transition-colors duration-300" />
          </div>
        )}
        {
            title && <h4 className='text-base font-semibold text-neutral-900 tracking-tight leading-snug transition-colors duration-300'>{title}</h4>
        }
    </div>
  )
}

export default FeatureCard