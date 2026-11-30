import bgcal from '../assets/bg-cal.jpg'
import image4 from '../assets/image4.jpg'
import { Link } from 'react-router-dom'
import logo from "../assets/facebook-bg-png.png";
import WhyChooseUs from './WhyChooseUs';


function About(){
    return(
        <>
        <div className="relative bg-black w-full h-100 overflow-hidden text-white">
            <img className='absolute h-full w-full object-cover' src={bgcal} alt="bgcal" />
            <div className="absolute inset-0 bg-black/60"/>
            <div className='relative flex flex-col h-full z-10 justify-center items-center text-white m-4 p-4 gap-2'>
                <h1 className=' font-bold text-2xl'>ABOUT SUNTASTIC SOLAR CORP</h1>
                <p className='text-base text-center'>
                    A better future where every household in the Philippines runs on solar power which is<br/> 
                    sustainable, less expensive and clean.</p>
                    <button className='bg-green-700 m-4 px-6 py-3 rounded-xl'>Contact Us</button>
            </div>
        </div>
        <div className='flex flex-row justify-center m-20'>
            <div className='flex flex-col m-4 gap-2 justify-center'>
                <h3 className='font-bold'>YOUR MOST RELIABLE SOLAR PARTNER</h3>
                <h6 className='font-extrabold text-3xl'>SUNTASTIC SOLAR CORP</h6>
                <p className='text-balance'>is Trusted Renewable Energy Company dedicated to Delivering High-Quality Solar Energy Solutions to residentials, commercial, and industrial clients across the Philippines. Established in April 2026, Suntastic Solar Corporation is a solar energy solutions provider committed<br/> 
                to making clean, reliable, and sustainable energy accessible to Filipino homes and businesses.</p>
                <p className='text-balance'>We specialize in providing comprehensive solar energy solutions for residential, commercial, and <br/>
                industrial applications. Through quality solar products, professional installation, and carefully designed systems, <br/>
                we aim to deliver solutions that meet the unique energy needs of every client.</p>
                <p className='text-balance'>Our commitment goes beyond installation. We value customer satisfaction by providing reliable service, <br/>
                proper system commissioning, and dedicated after-sales support to ensure long-term performance and peace of mind.</p>
                <p className='text-balance'>Guided by our commitment to People, Planet, and Progress, we strive to contribute to a more<br/>
                 sustainable future by promoting renewable energy, reducing dependence on conventional electricity, <br/>
                 and helping Filipinos embrace the benefits of solar power. <b>Our Vision: "Solar to Every Filipino."</b></p><br/>


            </div>

            <div className='flex flex-col m-4 gap-2'>
                <img className='rounded-xl w-150 h-full shadow' src={image4} alt="imagehere" />
            </div>
        </div>
        <div className='flex flex-row justify-center m-20 text-center text-balance'>
            <div className='flex flex-col m-4 gap-2 justify-center'>
                <h1 className='font-bold text-green-700 text-3xl'>Our Mission</h1>
                <p className='text-balance'>To be the leading renewable energy provider in the Philippines, bringing sustainable solar solutions to every home, business, and community — making clean energy accessible and affordable for all.
                    To advocate solar power and accelerate the Philippines’ <br/>
                     transition to a renewable energy center in the world.</p>
            </div>

            <div className='flex flex-col m-4 gap-2'>
                <h1 className='font-bold text-green-700 text-3xl'>Our Vision</h1>
                <p className='text-balance'>
                    To deliver high-quality, affordable, and reliable solar energy systems through professional installation, excellent customer service, and continuous innovation — while building long-term partnerships with every client we serve.
                    A better future where the Philippines uses solar energy <br/>
                which is sustainable, less expensive, and clean.</p>
            </div>
        </div>
        <div className='items-center text-3xl font-bold text-center p-4'>
            <h1 className='font-bold text-green-700 text-3xl mb-12'>Core Values</h1>
        </div>
        
        <div className='flex flex-row  gap-4 justify-center items-stretch max-w-6xl mx-auto'>
            <div className='text-center items-center'>
                <h2 className='font-semibold mb-2'>INTEGRITY</h2>
                <p className="text-sm text-gray-600">We operate with honesty, transparency, accountability and ethical standards in everything we do and in all our dealings.</p>
            </div>
            <div className="w-px bg-gray-300 self-stretch" />
           <div className='text-center h-50'>
                <h2 className='font-semibold mb-2'>INNOVATION</h2>
                <p className="text-sm text-gray-600">We embrace new technologies and creative solutions to deliver the best solar systems.</p>
            </div>
            <div className="w-px bg-gray-300 self-stretch" />
            <div className='text-center h-50'>
                <h2 className='font-semibold mb-2'>EXCELLENCE</h2>
                <p className="text-sm text-gray-600">We maintain the highest standards in quality, workmanship, and professional service.</p>
            </div>
            <div className="w-px bg-gray-300 self-stretch" />
            <div className='flex flex-col text-center text-balance'>
                <h2 className='font-semibold mb-2'>SUSTAINABILITY</h2>
                <p className="text-sm text-gray-600">We are committed to protecting the environment through clean, renewable solar energy.</p>
            </div>
            <div className="w-px bg-gray-300 self-stretch" />
            <div className='text-center'>
                <h2 className='font-semibold m-2 mb-2'>CUSTOMER SATISFACTION</h2>
                <p className="text-sm text-gray-600">Our clients' success and satisfaction are at the heart of every project we undertake.</p>
            </div>
        </div>
        <div className='flex flex-row gap-4 relative overflow-hidden items-center h-100 w-full'>
            <WhyChooseUs />
        </div>





              <div className="bg-green-800 w-full h-100 text-white p-8">
        <div className="flex flex-row justify-around items-center align-center my-auto">
            <div className="flex flex-col">
                <img className="w-auto h-50" src={logo} alt="logo here" />
                <h6 className="text-balance">
                    Suntastic Solar Corp is an Construction company<br/>
                    specializing in solar power technology. Our team of experts <br/>
                    is dedicated to finding the solar solution that's right for <br/>
                    you. Contact us for a free consultation.
                </h6>
            </div>
            <div className="flex flex-col gap-4">
                <h6>Links</h6>
                <ul className="flex flex-col">
                    <Link to="/" className="hover:text-green-400 transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-green-400 transition-colors">About</Link>
                    <Link to="/projects" className="hover:text-green-400 transition-colors">Our Projects</Link>
                    <Link to="/why-solar" className="hover:text-green-400 transition-colors">Why Solar</Link>
                    <Link to="/contact" className="hover:text-green-400 transition-colors">Contact Us</Link>
                </ul>
            </div>
            <div className="flex flex-col gap-4">
                <h6>CONTACT INFORMATION</h6>
                <h6 className="text-balance">
                    1053 Zapote rd,<br/>
                    Caloocan City, Philippines <br/>
                    near at wadfow ammena construction supplies trading <br/>
                </h6>
                <p>suntasticsolarcorporation@gmail.com</p>
            </div>
        
            <div className="flex flex-col gap-4">
                <h6>CONNECT WITH US!</h6>
                <div className="flex flex-row">
                </div>
                <p>
                    Tel No.: (02) 8641 6976 | 0969 018 6025 <br/>
                </p>
            </div>
        </div>
      </div>
        </>
    );
}

export default About