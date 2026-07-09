import React from 'react'

const AboutCard = ({data}) => {
    const {icon, title, description} = data;
  return (
    <div className='flex flex-col items-center text-center lg:items-start lg:text-left'>
        <img src={icon} alt={title} />
        <h3 className='heading text-3xl mt-10 mb-4'>{title}</h3>
        <p className='body foreground-subtle'>{description}</p>
    </div>
  )
}

export default AboutCard