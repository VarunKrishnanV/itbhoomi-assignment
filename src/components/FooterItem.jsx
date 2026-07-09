import React from 'react'

const FooterItem = ({ data }) => {
    const { sectionTitle, links } = data
    return (
        <div>
            <p className='body uppercase foreground-subtle text-sm font-bold mb-4 text-center lg:text-left'>{sectionTitle}</p>
            <nav>
                <ul className='text-center lg:text-left'>
                    {
                        links.map((item) => {
                            return (
                                <li className='mb-2' key={item.title}><a className='link font-bold hover:underline' href="#">{item.title}</a></li>
                            )
                        })
                    }
                </ul>
            </nav>
        </div>
    )
}

export default FooterItem