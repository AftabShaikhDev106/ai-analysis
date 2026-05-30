import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Loader2, CircleDot } from 'lucide-react'
import Header from '../components/common/Header'

const steps = [
  { id: 0, label: "Scanning Website Architecture…", detail: "Reading sitemaps, index logs, and file schemas..." },
  { id: 1, label: "Evaluating SEO Performance…", detail: "Analyzing metadata, crawl depths, and keywords..." },
  { id: 2, label: "Measuring AI Visibility…", detail: "Checking LLM indexation status and perplexity scores..." },
  { id: 3, label: "Analyzing Conversion Opportunities…", detail: "Evaluating user flow friction and funnel drop-offs..." },
  { id: 4, label: "Benchmarking Against Competitors…", detail: "Extracting authority gaps against leading competitors..." },
  { id: 5, label: "Generating Strategic Recommendations…", detail: "Running proprietary heuristic growth algorithms..." },
  { id: 6, label: "Building ISA Growth Report…", detail: "Compiling charts and structuring layout components..." },
  { id: 7, label: "Finalizing Executive Summary…", detail: "Synthesizing core takeaways into final PDF format..." },
]

const Analysis = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (currentStep < steps.length) {
      const delay = currentStep === 0 ? 3000 : 2500
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1)
      }, delay)
      return () => clearTimeout(timer)
    } else {
      setIsCompleted(true)
      const timer = setTimeout(() => {
        navigate('/result')
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [currentStep, navigate])

  return (
    <div className='w-full min-h-screen bg-brand-light flex flex-col justify-between pb-12 transition-all duration-300'>
      <Header text="Analysis in Progress" />

      <main className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grow flex flex-col items-center justify-center py-8 relative z-10'>
        <div className='w-full border-b border-neutral-200/55 p-6 sm:p-10 md:p-14 transition-all duration-300'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'>
            
            <div className='lg:col-span-5 flex flex-col items-center justify-center select-none'>
              <div className='relative w-56 h-56 xs:w-64 xs:h-64 sm:w-80 sm:h-80 md:w-90 md:h-90 lg:w-96 lg:h-96 flex items-center justify-center rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.01)]'>
                
                <svg className='absolute w-[98%] h-[98%] text-brand-gold/20 animate-spin-slow' viewBox='0 0 100 100'>
                  <circle cx='50' cy='50' r='48' stroke='currentColor' strokeWidth='0.5' strokeDasharray='2 6' fill='none' />
                </svg>

                <svg className='absolute w-[92%] h-[92%] text-brand-gold/60 animate-spin-reverse' viewBox='0 0 100 100'>
                  <circle cx='50' cy='50' r='45' stroke='currentColor' strokeWidth='1.5' strokeDasharray='120 200' fill='none' />
                </svg>

                <svg className='absolute w-[86%] h-[86%] text-brand-gold/40 animate-spin-slow' viewBox='0 0 100 100'>
                  <circle cx='50' cy='50' r='42' stroke='currentColor' strokeWidth='0.75' strokeDasharray='90 230' fill='none' />
                </svg>

                <svg className='absolute w-[80%] h-[80%] text-brand-gold/30 animate-spin-fast' viewBox='0 0 100 100'>
                  <circle cx='50' cy='50' r='39' stroke='currentColor' strokeWidth='1' strokeDasharray='30 290' fill='none' />
                </svg>

                <svg className='absolute w-[74%] h-[74%] text-brand-gold/15 animate-spin-reverse' viewBox='0 0 100 100'>
                  <circle cx='50' cy='50' r='36' stroke='currentColor' strokeWidth='1.25' strokeDasharray='1 5' fill='none' />
                </svg>

                <div className='absolute w-[68%] h-[68%] rounded-full border border-neutral-200/40 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.02)] flex flex-col items-center justify-center p-4 sm:p-6 text-center select-none z-10'>
                  <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-neutral-900 tracking-tight leading-none'>ISA</h2>
                  <h4 className='text-[6px] sm:text-[8px] md:text-[9px] lg:text-[10px] font-extrabold text-neutral-800 tracking-widest uppercase mt-1 sm:mt-2'>MEDIA GROUP</h4>
                  
                  <div className='w-6 sm:w-8 h-px bg-neutral-200/80 my-2 sm:my-3' />
                  
                  <span className=' text-[10px] md:text-xs font-bold text-neutral-900 tracking-[0.16em] uppercase'>
                    ISA VISIBILITY ENGINE™
                  </span>
                </div>
              </div>
            </div>

            <div className='hidden lg:block w-px h-96 bg-neutral-200/55 self-center lg:col-span-1 justify-self-center' />

            <div className='lg:col-span-6 flex flex-col text-left justify-center lg:pl-4'>
              <h2 className='text-lg sm:text-xl font-bold text-neutral-900 tracking-tight mb-7 flex items-center gap-2 select-none'>
                <span>Running ISA Visibility Engine™</span>
                {isCompleted && (
                  <span className='inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-50 text-green-700 border border-green-200 animate-pulse'>
                    Complete
                  </span>
                )}
              </h2>

              <div className='space-y-4 md:space-y-4.5'>
                {steps.map((step, index) => {
                  const isActive = index === currentStep
                  const isPast = index < currentStep

                  return (
                    <div 
                      key={step.id} 
                      className={`flex items-center gap-3.5 transition-all duration-500 ${
                        isActive ? 'scale-[1.01] translate-x-1.5' : ''
                      }`}
                    >
                      <div className='shrink-0 select-none'>
                        {isPast ? (
                          <CheckCircle2 className='w-5.5 h-5.5 text-brand-gold fill-brand-gold/10' />
                        ) : isActive ? (
                          <div className='relative w-5.5 h-5.5 flex items-center justify-center'>
                            <div className='absolute inset-0 rounded-full bg-brand-gold/10 animate-ping' />
                            <Loader2 className='w-5 h-5 text-brand-gold animate-spin relative z-10' />
                          </div>
                        ) : (
                          <CircleDot className='w-5.5 h-5.5 text-neutral-300' />
                        )}
                      </div>

                      <span 
                        className={`text-[13px] sm:text-sm font-semibold tracking-tight transition-all duration-300 ${
                          isActive 
                            ? 'text-brand-gold font-bold scale-[1.02]' 
                            : isPast 
                              ? 'text-neutral-800' 
                              : 'text-neutral-400'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

          </div>
        </div>
      </main>

      <footer className='max-w-3xl mx-auto px-4 w-full text-center relative z-10 select-none'>
        {!isCompleted ? (
          <div className='flex flex-col items-center justify-center transition-all duration-500'>
            <h4 className='text-xs sm:text-sm font-semibold text-brand-gold tracking-wide animate-pulse'>
              {steps[Math.min(currentStep, steps.length - 1)]?.detail || "Identifying Hidden Growth Opportunities..."}
            </h4>
            <p className='text-[10px] sm:text-xs text-neutral-400 font-semibold tracking-wide mt-2.5'>
              Please wait while ISA Growth Analyzer prepares your executive report.
            </p>
          </div>
        ) : (
          <div className='flex flex-col items-center justify-center transition-all duration-700 scale-100'>
            <h4 className='text-xs sm:text-sm font-semibold text-brand-gold tracking-wide uppercase animate-pulse'>
              Analysis Complete • Redirecting to Results
            </h4>
          </div>
        )}
      </footer>

    </div>
  )
}

export default Analysis