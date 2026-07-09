import { footerData } from '../data/footerData';
import FooterItem from './FooterItem';

const Footer = () => {
  return (
    <div className='p-20 muted-background mt-20 relative'>
      <div className='container relative z-10'>

        <div className='flex justify-between border-b pb-10 flex-col items-center gap-10 lg:flex-row'>
          <img className='object-contain' src="/images/logo.svg" alt="Logo" />
          <nav>
            <ul className='flex gap-4 items-center'>
              <li><a href="#"><img className='w-6 social-link' src="/images/icon-facebook.svg" alt="Facebook" /></a></li>
              <li><a href="#"><img className='w-6 social-link' src="/images/icon-twitter.svg" alt="Facebook" /></a></li>
              <li><a href="#"><img className='w-6 social-link' src="/images/icon-pinterest.svg" alt="Facebook" /></a></li>
              <li><a href="#"><img className='w-6 social-link' src="/images/icon-instagram.svg" alt="Facebook" /></a></li>
            </ul>
          </nav>
        </div>
        <div className='grid grid-cols-1 gap-10 my-8 lg:grid-cols-4'>
          {
            footerData.map((item) => <FooterItem key={item.sectionTitle} data={item} />)
          }
        </div>
      </div>
          <img className='absolute top-0 left-0' src="/images/bg-pattern-footer-desktop.svg" alt="" />
    </div>
  )
}

export default Footer