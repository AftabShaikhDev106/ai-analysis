import React from 'react'
import { Globe, Search, User, Filter, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react'
import FeatureCard from '../common/FeatureCard'

const HeroSection = () => {
  return (
    <section className='w-full min-h-[calc(100vh-88px)] bg-brand-light flex flex-col justify-between py-12 md:py-16 relative overflow-hidden'>
      
      
      

      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grow flex flex-col items-center justify-center text-center relative z-10 my-auto'>
        
        
        <h1 className='text-[34px] sm:text-5xl md:text-[58px] font-black tracking-tight text-neutral-900 leading-none select-none'>
          ISA <span className='text-brand-gold'>Growth</span> Analyzer<span className='align-super text-lg sm:text-2xl font-semibold select-none ml-0.5'>™</span>
        </h1>

        
        <h3 className='text-[10px] sm:text-xs md:text-sm font-semibold text-neutral-800 tracking-[0.16em] uppercase mt-4 md:mt-5'>
          AI-Powered Website Visibility & Growth Audit
        </h3>

        
        <p className='text-sm sm:text-base md:text-[17px] text-neutral-500 max-w-xl sm:max-w-2xl font-medium leading-relaxed mt-4 sm:mt-5'>
          Enter your website URL and get a complete analysis of your visibility,<br className='hidden sm:block' />
          SEO performance, AI-readiness and conversion potential.
        </p>

        
        <div className='w-full max-w-3xl mt-9 px-1'>
          <div className='bg-white rounded-xl border border-neutral-200/90 shadow-[0_12px_34px_rgba(0,0,0,0.04)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)] p-2 md:pl-6 md:pr-2.5 md:py-2.5 flex flex-col md:flex-row items-center gap-3 transition-all duration-300'>
            
            
            <div className='flex items-center gap-3 w-full pl-2 md:pl-0 py-2 md:py-0 border-b md:border-b-0 border-neutral-100'>
              <Globe className='w-5.5 h-5.5 text-neutral-400 shrink-0' />
              <input 
                type="text" 
                placeholder="Enter your website URL (e.g. www.yourwebsite.com)" 
                className='w-full bg-transparent text-sm text-neutral-800 placeholder-neutral-400/80 font-semibold focus:outline-none'
              />
            </div>

            
            <button className='w-full md:w-auto shrink-0 bg-neutral-950 text-white font-bold text-xs tracking-wider uppercase rounded-lg px-7 py-4 md:py-3.5 flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[0.98] transition-all duration-300 border border-amber-500/20 hover:border-amber-500/50 shadow-md shadow-neutral-950/10 cursor-pointer'>
              <span>Analyze Website</span>
              <ArrowRight className="w-4 h-4 text-neutral-300" />
            </button>
          </div>
        </div>

        
        <div className='flex items-center justify-center gap-2 mt-5 select-none'>
          <ShieldCheck className='w-4.5 h-4.5 text-neutral-500 shrink-0' />
          <span className='text-[10px] sm:text-xs text-neutral-400 font-bold tracking-wide'>
            Secure. Confidential. Powered by <span className='text-neutral-500'>ISA Growth Intelligence™</span>
          </span>
        </div>

      </div>

      
      <div className='w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 md:mt-16 pt-8  relative z-10'>
        <div className='grid grid-cols-2 md:grid-cols-5 gap-y-6 gap-x-2 items-stretch md:divide-x divide-neutral-200/55'>
          
          <div className='pt-4 md:pt-0'>
            <FeatureCard 
              icon={Search} 
              title="SEO & AI Visibility" 
            />
          </div>
          
          <div className='pt-4 md:pt-0 md:pl-2'>
            <FeatureCard 
              icon={User} 
              title="User Experience" 
            />
          </div>
          
          <div className='pt-4 md:pt-0 md:pl-2'>
            <FeatureCard 
              icon={Filter} 
              title="Conversion Optimization" 
            />
          </div>
          
          <div className='pt-4 md:pt-0 md:pl-2'>
            <FeatureCard 
              icon={ShieldCheck} 
              title="Authority & Trust" 
            />
          </div>
          
          <div className='pt-4 md:pt-0 md:pl-2'>
            <FeatureCard 
              icon={TrendingUp} 
              title="Growth Opportunities" 
            />
          </div>

        </div>
      </div>

    </section>
  )
}

export default HeroSection