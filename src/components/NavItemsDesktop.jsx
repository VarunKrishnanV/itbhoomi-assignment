const NavItemsDesktop = () => {
  return (
    <>
        <ul className='items-center font-semibold flex gap-5 uppercase'>
          <li className='link'><a href='#'>How we work</a></li>
          <li className='link'><a href='#'>Blog</a></li>
          <li className='link'><a href='#'>Account</a></li>
          <li><a href='#'><button className='btn uppercase primary-background primary-foreground px-6 py-2'>View Plans</button></a></li>
        </ul>
    </>
  )
}

export default NavItemsDesktop