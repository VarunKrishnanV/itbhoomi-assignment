import React from 'react'

const Hero = () => {
  return (
    <section className='lg:p-20 primary-background primary-foreground relative'>
       <div className=' container flex lg:gap-30 gap:0 items-center flex-col-reverse lg:flex-row'>
         <div className='lg:w-6/12 p-20 lg:p-0 flex flex-col justify-center items-center lg:justify-start lg:items-start'>
            <div className='h-[1px] w-3/12 background mb-16 hidden lg:block'></div>
            <h1 className='heading text-5xl text-center lg:text-left lg:text-7xl mb-4'>Humanizing your insurance.</h1>
            <p className=' text-center lg:text-left body mb-2 font-light mb-5'>Get your life insurance coverage easier and faster. We blend our expertise and technology to help you find the plan that's right for you. Ensure you and your loved ones are protected</p>
            <button className='btn uppercase background foreground px-3 py-2 font-bold'>View Plans</button>
        </div>
        <div className='lg:w-6/12 w-12/12 mb-0 lg:mb-[-200px]'>
            <img className='w-full h-full relative z-10' src="/images/image-intro-desktop.jpg" alt="" />
        </div>
       </div>
       <img className='absolute right-0 top-0 z-20 hidden lg:block' src="/images/bg-pattern-intro-right-desktop.svg" alt="" />
       <img className='absolute left-0 z-20 top-[80%]' src="/images/bg-pattern-intro-left-desktop.svg" alt="" />
    </section>
  )
}

export default Hero