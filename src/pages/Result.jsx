import React from 'react'
import { Check, Download, Calendar, CheckCircle2 } from 'lucide-react'
import Header from '../components/common/Header'

const leftFeatures = [
  "SEO Analysis",
  "AI Search Visibility",
  "User Experience Review",
  "Conversion Optimization"
]

const rightFeatures = [
  "Authority & Trust Signals",
  "Growth Opportunities",
  "Strategic Recommendations"
]

const Result = () => {
  return (
    <div className='w-full min-h-screen bg-brand-light flex flex-col justify-between pb-12 transition-all duration-300'>
      <Header text="analysis complete" />

      <main className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grow flex flex-col items-center justify-center py-8 relative z-10'>
        <div className='w-full  p-6 sm:p-10 md:p-12 py-0! transition-all duration-300'>
          
          <div className='grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center'>
            
            <div className='md:col-span-5 flex flex-col items-center justify-center select-none'>
              <div className='relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 sm:border-8 border-emerald-600 flex items-center justify-center bg-emerald-50/20 shadow-sm shrink-0'>
                <Check className='w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 text-emerald-600' strokeWidth={3.5} />
                <div className='absolute bottom-[-30px] w-28 sm:w-36 h-3 bg-emerald-800/30 blur-md rounded-full' />
              </div>
            </div>

            <div className='md:col-span-7 flex flex-col text-left justify-center'>
              <h1 className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-neutral-900 tracking-tight leading-none'>
                Analysis Complete
              </h1>
              <p className='text-sm sm:text-base md:text-[17px] text-neutral-500 font-medium tracking-tight mt-3.5'>
                Your website growth report is ready.
              </p>

              <div className='mt-7'>
                <h3 className='text-xs sm:text-sm font-bold text-neutral-800 tracking-wider uppercase'>
                  Report Includes
                </h3>
                
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 mt-4.5'>
                  <div className='space-y-3.5'>
                    {leftFeatures.map((feature, i) => (
                      <div key={i} className='flex items-center gap-2.5'>
                        <CheckCircle2 className='w-5 h-5 text-emerald-600 shrink-0 fill-emerald-50' />
                        <span className='text-sm sm:text-[15px] font-semibold text-neutral-800 tracking-tight'>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className='space-y-3.5 mt-3.5 sm:mt-0'>
                    {rightFeatures.map((feature, i) => (
                      <div key={i} className='flex items-center gap-2.5'>
                        <CheckCircle2 className='w-5 h-5 text-emerald-600 shrink-0 fill-emerald-50' />
                        <span className='text-sm sm:text-[15px] font-semibold text-neutral-800 tracking-tight'>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          <div className='flex flex-col sm:flex-row gap-4 mt-10 w-full'>
            <button className='w-full sm:w-1/2 bg-neutral-950 text-white font-bold text-xs tracking-wider uppercase rounded-xl px-7 py-4.5 flex items-center justify-center gap-2.5 hover:bg-neutral-800 active:scale-[0.98] transition-all duration-300 border border-neutral-800/25 shadow-md shadow-neutral-950/10 cursor-pointer'>
              <Download className='w-4.5 h-4.5 text-neutral-300' />
              <span>Download PDF Report</span>
            </button>
            
            <button className='w-full sm:w-1/2 bg-brand-gold text-white font-bold text-xs tracking-wider uppercase rounded-xl px-7 py-4.5 flex items-center justify-center gap-2.5 hover:bg-[#a3793b] active:scale-[0.98] transition-all duration-300 shadow-md shadow-brand-gold/10 cursor-pointer'>
              <Calendar className='w-4.5 h-4.5 text-amber-100' />
              <span>Book Free Growth Review</span>
            </button>
          </div>

         <div className='w-full border-t border-neutral-200 mt-9 pt-2'>
             <div className='flex items-start sm:items-center gap-4 w-full  rounded-2xl p-5  max-w-2xl mx-auto'>
            <Calendar className='w-16 h-16 text-neutral-700 shrink-0 mt-0.5 sm:mt-0' strokeWidth={1.5} />
            <p className='text-xs sm:text-sm md:text-base font-semibold text-neutral-600 tracking-tight leading-relaxed text-left'>
              Schedule a free strategy session with one of our specialists <br className='hidden sm:block' />
              and turn insights into growth.
            </p>
          </div>
         </div>

        </div>
      </main>

      <footer className='w-full' />
    </div>
  )
}

export default Result