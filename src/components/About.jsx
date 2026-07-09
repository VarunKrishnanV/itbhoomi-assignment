import { aboutData } from '../data/aboutData'
import AboutCard from './AboutCard'

const About = () => {
    return (
        <section className='mt-60 lg:p-20 p-10 background foreground relative'>

            <div className='container gap-30'>
                <div className='h-[1px] w-2/12 primary-background mb-16 m-auto lg:m-16 lg:ml-0'></div>
                <h2 className='heading text-5xl lg:text-7xl lg:text-left mb-20 text-center'>We're different.</h2>
                <div className='grid lg:grid-cols-3 grid-cols-1 gap-20'>
                    {
                        aboutData.map((data) => {
                            return <AboutCard key={data.title} data={data} />
                        })
                    }
                </div>

            </div>
        </section>
    )
}

export default About