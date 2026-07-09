import NavItemsDesktop from './NavItemsDesktop'
import NavItemsMobile from './NavItemsMobile'

const Navbar = ({setIsMobileNavOpen, isMobileNavOpen}) => {
  return (
    <nav className='background'>
      <div className='lg:px-20 px-8 container flex items-center justify-between py-6 px-4'>
        <div className='shrink-0'>
          <img className='w-20 ' src="/images/logo.svg" alt="Logo" />
        </div>
        <div className="hidden lg:block">
          <NavItemsDesktop />
        </div>
        <div className="block lg:hidden">
         <button className='cursor-pointer' onClick={() => setIsMobileNavOpen(true)}>
           <img src="/images/icon-hamburger.svg"  alt="" />
         </button>
          { isMobileNavOpen && <NavItemsMobile setIsMobileNavOpen = {setIsMobileNavOpen} /> }
        </div>
      </div>
    </nav>
  )
}

export default Navbar