import aboutbg from '../assets/aboutbg.jpg'
import image4 from '../assets/ianairshot.jpg'
import { Link } from 'react-router-dom'
import Footer from './Footer';
import WhyChooseUs from './WhyChooseUs';


function About(){
    return(
        <>
        <div className="relative bg-black w-full min-h-100 overflow-hidden text-white">
            <img className='absolute h-full w-full object-cover' src={aboutbg} alt="aboutbg" />
            <div className="absolute inset-0 bg-black/60"/>
            <div className='relative z-10 flex min-h-100 flex-col items-center justify-center gap-2 px-4 pt-24 pb-8 text-center text-white'>
                <h1 className=' font-bold text-2xl'>ABOUT SUNTASTIC SOLAR CORP</h1>
                <p className='text-base text-center'>
                    A better future where every household in the Philippines runs on solar power which is sustainable, less expensive and clean.</p>
                    <Link to="/contact" className='bg-green-700 m-4 px-6 py-3 rounded-xl'>Contact Us</Link>
            </div>
        </div>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-center gap-6 px-6 py-12 lg:flex-row lg:items-stretch'>
            <div className='flex flex-1 flex-col gap-3 justify-center'>
                <h3 className='font-bold'>YOUR MOST RELIABLE SOLAR PARTNER</h3>
                <h6 className='font-extrabold text-3xl'>SUNTASTIC SOLAR CORP</h6>
                <p className='text-balance'>is Trusted Renewable Energy Company dedicated to Delivering High-Quality Solar Energy Solutions to residentials, commercial, and industrial clients across the Philippines. Established in April 2026, Suntastic Solar Corporation is a solar energy solutions provider committed to making clean, reliable, and sustainable energy accessible to Filipino homes and businesses.</p>
                <p className='text-balance'>We specialize in providing comprehensive solar energy solutions for residential, commercial, and industrial applications. Through quality solar products, professional installation, and carefully designed systems, we aim to deliver solutions that meet the unique energy needs of every client.</p>
                <p className='text-balance'>Our commitment goes beyond installation. We value customer satisfaction by providing reliable service, proper system commissioning, and dedicated after-sales support to ensure long-term performance and peace of mind.</p>
                <p className='text-balance'>Guided by our commitment to People, Planet, and Progress, we strive to contribute to a more sustainable future by promoting renewable energy, reducing dependence on conventional electricity, and helping Filipinos embrace the benefits of solar power. <b>Our Vision: "Solar to Every Filipino."</b></p>


            </div>

            <div className='flex w-full flex-1 flex-col'>
                <img className='h-64 w-full rounded-xl object-cover shadow sm:h-96 lg:h-full' src={image4} alt="imagehere" />
            </div>
        </div>
        <div className='mx-auto flex max-w-6xl flex-col justify-center gap-10 px-6 py-10 text-center text-balance md:flex-row'>
            <div className='flex flex-1 flex-col gap-2'>
                <h1 className='font-bold text-green-700 text-3xl'>Our Mission</h1>
                <p className='text-balance'>To be the leading renewable energy provider in the Philippines, bringing sustainable solar solutions to every home, business, and community — making clean energy accessible and affordable for all.
                    To advocate solar power and accelerate the Philippines’ transition to a renewable energy center in the world.</p>
            </div>

            <div className='flex flex-1 flex-col gap-2'>
                <h1 className='font-bold text-green-700 text-3xl'>Our Vision</h1>
                <p className='text-balance'>
                    To deliver high-quality, affordable, and reliable solar energy systems through professional installation, excellent customer service, and continuous innovation — while building long-term partnerships with every client we serve.
                    A better future where the Philippines uses solar energy which is sustainable, less expensive, and clean.</p>
            </div>
        </div>
        <div className='items-center text-3xl font-bold text-center p-4'>
            <h1 className='font-bold text-green-700 text-3xl mb-12'>Core Values</h1>
        </div>
        
        <div className='mx-auto grid max-w-6xl gap-8 px-6 pb-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4'>
            <div className='text-center items-center'>
                <h2 className='font-semibold mb-2'>INTEGRITY</h2>
                <p className="text-sm text-gray-600">We operate with honesty, transparency, accountability and ethical standards in everything we do and in all our dealings.</p>
            </div>
           <div className='text-center'>
                <h2 className='font-semibold mb-2'>INNOVATION</h2>
                <p className="text-sm text-gray-600">We embrace new technologies and creative solutions to deliver the best solar systems.</p>
            </div>
            <div className='text-center'>
                <h2 className='font-semibold mb-2'>EXCELLENCE</h2>
                <p className="text-sm text-gray-600">We maintain the highest standards in quality, workmanship, and professional service.</p>
            </div>
            <div className='flex flex-col text-center text-balance'>
                <h2 className='font-semibold mb-2'>SUSTAINABILITY</h2>
                <p className="text-sm text-gray-600">We are committed to protecting the environment through clean, renewable solar energy.</p>
            </div>
            <div className='text-center'>
                <h2 className='font-semibold m-2 mb-2'>CUSTOMER SATISFACTION</h2>
                <p className="text-sm text-gray-600">Our clients' success and satisfaction are at the heart of every project we undertake.</p>
            </div>
        </div>
        
        <WhyChooseUs />
        
        
        <Footer />
        </>
    );
}

export default About