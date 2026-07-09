const NavItemsMobile = ({ setIsMobileNavOpen }) => {

    const handleNavClose = () => {
        setIsMobileNavOpen(false)
    }

    return (

        <div className='absolute inset-0 z-50'>
            <div className='lg:px-20 px-8 container flex items-center justify-between py-6'>
                <div className='shrink-0'>
                    <img className='w-20 ' src="/images/logo.svg" alt="Logo" />
                </div>
                <div className="block lg:hidden">
                    <button className='cursor-pointer' onClick={() => handleNavClose(false)}>
                        <img src="/images/icon-close.svg" alt="" />
                    </button>
                </div>
            </div>
            <div className='dark-background w-full h-full mob-menu-container p-20'>
                <ul className='items-center font-semibold flex flex-col gap-10 uppercase'>
                    <li onClick={handleNavClose} className='text-lg w-full text-center mob-link'> <a href='#'>How we work</a></li>
                    <li onClick={handleNavClose} className='text-lg w-full text-center mob-link'> <a href='#'>Blog</a></li>
                    <li onClick={handleNavClose} className='text-lg w-full text-center mob-link'> <a href='#'>Account</a></li>
                    <li onClick={handleNavClose} className='text-lg w-full'>
                        <button className='btn uppercase primary-foreground border w-full  px-6 py-2'> <a href='#'>View Plans</a></button>
                    </li>
                </ul>
            </div>
            <img src="/images/bg-pattern-mobile-nav.svg" className='absolute bottom-0 w-full opacity-10' alt="" />
        </div>
    )
}

export default NavItemsMobile