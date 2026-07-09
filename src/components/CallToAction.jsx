const CallToAction = () => {
    return (
        <div className='container relative'>
            <div className='m-8 primary-background gap-12 p-10 text-center lg:text-left lg:p-20 flex items-center flex-col lg:flex-row justify-between relative'>
                <p className='relative z-10 lg:w-6/12 heading text-4xl lg:text-6xl primary-foreground'>Find out more about how we work</p>
                <a href="#" className='z-10'>
                    <button className='btn uppercase background foreground px-3 py-2 font-bold w-max text-nowrap '>How we work</button>
                </a>

                <img src="/images/bg-pattern-how-we-work-desktop.svg" alt="patten" className='z-0 absolute top-0 right-0 bottom-0 h-full opacity-50' />
            </div>
        </div>
    )
}

export default CallToAction