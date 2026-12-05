import heroImage from "../assets/commercial.jpg";
import image1 from "../assets/image1.jpg";
import image2 from "../assets/ate-vi1.jpg";
import image3 from "../assets/ian.jpg";
import ian from "../assets/ian.jpg";
import ianairshot from "../assets/ianairshot.jpg";
import residential from "../assets/residential.jpg";
import commercial from "../assets/commercial.jpg";
import industrial from "../assets/industrial.jpg";
import testimonial from "../assets/forbg.jpeg";
import image4 from "../assets/4.jpeg";
import Footer from "./Footer";
import { Star } from 'lucide-react';
import {useState } from 'react';
import { Link } from 'react-router-dom'
import OurProducts from './OurProducts';
import InstallationProcess from './InstallationProcess';
import FeaturedProjects from "./FeatureProject";
import boysimage from "../assets/boys.png";
import LogoMarque from "./LogoMarque";


const services = [
    {
        title: "Residential Solar",
        image: residential,
        description:
            "Rooftop solar for homes, reducing electricity bills and carbon footprint while increasing energy independence.",
    },
    {
        title: "Commercial Solar",
        image: commercial,
        description:
            "Solar systems for offices, malls and businesses.",
    },
    {
        title: "Industrial Solar",
        image: industrial,
        description:
            "Large-scale installations for factories and plants.",
    },
    {
        title: "Hybrid Systems",
        image: ianairshot,
        description:
            "Solar + battery for continuous, reliable power supply.",
    },
    {
        title: "Off Grid",
        image: image2,
        description:
            "Standalone solar for remote areas without grid access.",
    },
    {
        title: "Grid Tie",
        image: ian,
        description:
            "Connect to the utility grid and sell surplus energy back.",
    },
    {
        title: "Maintenance",
            image: boysimage,
            description:
                "Regular upkeep and repair for peak system efficiency.",
    },
    {
        title: "Energy Audit",
            image: image4,
            description:
                "Assess your energy usage and recommend the right solar solution.",
    },
];

const MESSENGER_URL = "https://m.me/SuntasticsolarCo/";

function Home(){
        const [bill, setBill] = useState("");
   const [cal, setCal] = useState<number>(0);
   const [totalPanels, setTotalPanels] = useState<number>(0);
      const [totalSave, setTotalSave] = useState<number>(0);

function calculate(){
    let electricBill = parseFloat(bill);
    let rate = 15;
    let monthlyKwh = electricBill / rate;
    let days = 30;
    let peakHours = 4.5;
    let dailyKwh = monthlyKwh / days;
    let systemSize = dailyKwh / peakHours;
    let systemSizeWatts = systemSize * 1000;

    let panelWatts = 660;
    let qtyPanels = systemSizeWatts / panelWatts;

    let savings = 0.5;
    let monthlySave = electricBill * savings;

    const average =  Math.round(systemSize);
    const totalPanels = Math.round(qtyPanels);
    const estimatedMonthlySave = monthlySave;

    setCal(average);
    setTotalPanels(totalPanels);
    setTotalSave(estimatedMonthlySave);

  

}
    return(
<>
    <div className="relative overflow-hidden min-h-screen lg:h-250 w-full">
        <img
            className="absolute inset-0 h-full w-full object-cover"
            src={heroImage}
            alt="Solar panel installation ng Suntastic Solar Corp"
            fetchPriority="high"
        />
            <div className="absolute inset-0 bg-black/60" />
            
            <div className="relative min-h-screen lg:min-h-0 lg:h-full z-10 flex flex-col justify-center items-center text-center px-4">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">SUNTASTIC SOLAR CORP</h1>
            <p className="text-lg md:text-2xl font-regular text-white mb-4">Empowering Your Future with <span className="text-green-500">Clean Energy.</span></p>
            <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                 <button onClick={() => window.location.href = '/contact'} className="bg-green-700 text-white py-2 px-10 rounded-full transition duration-300">Free Consultation</button>
                 <button onClick={() => window.location.href = '/contact'} className="bg-white text-green-700 py-2 px-10 rounded-full border border-green-700 transition duration-300">Free Ocular Site Visit</button>
            </div>
            </div>
    </div>
    <LogoMarque title="Our Trusted Brands" />
    <div className="relative flex w-full flex-col items-center justify-around gap-8 overflow-hidden bg-stone-50 px-6 py-10 lg:flex-row">
        <div className="w-full max-w-xl">
            <h1 className="text-green-700 font-bold py-4">Our Vision</h1>
            <h1 className="text-3xl md:text-5xl font-bold mb-4 py-4">Solar to Every Filipino</h1>
            <p className="py-4">Suntastic Solar Corporation provides innovative solar energy solutions for residential, commercial, and industrial applications across the Philippines.</p>
        <button className="bg-green-700 py-2 px-10 rounded text-white">Message Us Now</button>
        
        <div className=" text-center grid grid-cols-1 sm:grid-cols-3 bg-green-700 gap-2 my-4 p-5 text-white rounded-xl">
            <div className="">
                <h1 className="font-black text-2xl">FREE</h1><br/>
                <h3 className="font-medium text-base">Site Visit<br/>Ocular site assessment</h3>
            </div>
            <div className="flex-col">
                <h1 className="font-black text-2xl">CUSTOM</h1><br/>
                <h3 className="font-medium text-base">Solar Solutions<br/> Tailored energy systems</h3>
            </div>
            <div className="flex-row">
                <h1 className="font-black text-2xl">CARE</h1><br/>
                <h3 className="font-medium text-base">After-Sales<br/>Ongoing customer support</h3>
            </div>
        </div>
        </div>
        <div className="relative hidden h-125 w-150 shrink-0 lg:block">
                <div className="absolute top-0 left-0 w-[320px] h-70 rounded-xl border-2 border-yellow-500 overflow-hidden shadow-xl -rotate-3 z-10 mt-10">
                    <img className="w-full h-full object-cover" src={image1} alt="image-1" />
                </div>
                <div className="absolute top-15 right-0 w-75 h-65 rounded-xl border-2 border-yellow-500 overflow-hidden shadow-xl rotate-2 z-20">
                    <img className="w-full h-full object-cover" src={image2} alt="image-2" />
                </div>
                <div className="absolute bottom-0 left-15 w-85 h-60 rounded-xl border-2 border-yellow-500 overflow-hidden shadow-xl -rotate-1 z-30">
                    <img className="w-full h-full object-cover" src={image3} alt="image-3" />
                </div>
        </div>
    </div>

    <section className="w-full bg-white text-center my-8 px-6 py-8">
        <h1 className="text-2xl font-black p-4">Here's what we can do for you</h1>
        <hr id="guhit" className="w-20 mx-auto mb-4"/>
        <p className="max-w-3xl mx-auto">We offer a range of services to get you set up with solar, including installation, net metering assistance,
        and ongoing cleaning and maintenance. Let us take care of the details, so you can enjoy the benefits of
        renewable energy. Contact us today to learn more.</p>

        <div className="mx-auto mt-10 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
                <div key={service.title} className="flex flex-col text-start">
                    <img className="h-72 w-full rounded-xl object-cover" src={service.image} alt={service.title} loading="lazy" />
                    <h2 className="mt-4 font-bold text-2xl text-gray-900">{service.title}</h2>
                    <p className="py-2">{service.description}</p>
                    <Link to="/contact" className="mt-auto self-start bg-green-700 hover:bg-green-800 py-2 px-10 rounded-xl text-white">
                        Learn More
                    </Link>
                </div>
            ))}
        </div>
    </section>
    <OurProducts />
    <InstallationProcess />

<br/>

      <div className="relative flex justify-center items-center overflow-hidden min-h-200 w-full my-8 px-4 py-10">
        <img className="absolute inset-0 w-full h-full object-cover" src={industrial} alt="background calculator" />
        <div className="absolute inset-0 bg-black/60" />

        {/* Cards container — flex row, side by side */}
        <div className="relative z-10 flex w-full max-w-7xl flex-col items-center justify-center gap-6 lg:flex-row">

          {/* Left Card */}
          <div className="bg-white flex w-full max-w-120 flex-col rounded-2xl p-6">
            <h2>Average Electric Bill</h2>
            <input className="border mt-2 p-2 rounded-xl" type="text" value={bill} onChange={(e) => setBill(e.target.value)} placeholder="Type Electric bill here" />
            <button className="bg-green-800 rounded-xl p-1.5 text-white mt-2" onClick={calculate}>Calculate</button>
            <div className="flex flex-row justify-center gap-4 py-6 sm:px-6 w-full">
            <div className="flex w-full min-w-0 flex-col gap-2 text-center">
                <h1 className="text-2xl font-bold">#BawasBill</h1>
                <p>System Size</p>
                <input className="border-gray-600 bg-gray-200 rounded p-2 w-full min-w-0" type="text" value={cal} disabled />
                <p>Number of Panels</p>
                <input className="border-gray-600 bg-gray-200 rounded p-2 w-full min-w-0" type="text" value={totalPanels} disabled />
                <p>Estimated monthly savings*</p>
                <input className="border-gray-600 bg-gray-200 rounded p-2 w-full min-w-0" type="text" value={totalSave} disabled />
            </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="flex w-full max-w-200 flex-col rounded-2xl sm:p-6 text-white justify-center gap-6">
            <h1 className="font-bold text-3xl md:text-5xl"><span className="text-green-700">Install</span> <span className="text-yellow-500">Now!!</span><br/><span> Pay Later Soon</span></h1>
            <p>We’ve partnered with the top banks and trusted financing institutions in the Philippines. We want to make solar energy be more accessible to every Filipino by offering various payment schemes and financing options.</p>
                  <a href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" className="block text-center bg-green-800 rounded-xl p-2 text-white mt-2 w-full max-w-80">Message Us Now</a>
          </div>

        </div>
      </div>
      <FeaturedProjects />
      <div className="relative flex w-full flex-col overflow-hidden pb-10">
        <img className="absolute inset-0 h-full w-full scale-105 object-cover blur-sm" src={testimonial} alt="testimonialbackground" />
        <div className="absolute inset-0 bg-black/60" />
        <h1 className="relative z-10 text-white text-center font-bold text-2xl md:text-4xl px-4 py-12 md:py-20">What our customers say about us</h1>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-around text-white text-center py-6 items-center gap-8">
          <div className="w-full max-w-120 px-4 text-balance">
            <div className="flex flex-row justify-center gap-2 pb-1">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
            </div>
            <h6>The whole package is highly recommended! This includes panels, inverter, cabling and even the efficient manpower. The system was also explained clearly and supported by FAQ’s for our reference. Satisfied customer!</h6>
          <p className="font-bold">Karl<br/>Caloocan City</p>
          </div>
          {/*
          <div className="w-120 text-balance">
            <div className="flex flex-row justify-center gap-2 pb-1">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
            </div>
            <h6>We have decided to join the Green Bandwagon. Go Green, GoSolar!
                Fast and efficient service. Ready to respond to all queries issues and concerns were readily attended to. Thank you GoSolar Philippines</h6>
                <p className="font-bold">Mimi Detabali<br/>Dasmariñas City, Cavite</p>
          </div>
          <div className="w-120 text-balance">
            <div className="flex flex-row justify-center gap-2 pb-1">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400"/>
            </div>
            <h6>
              I have mine installed last October 4, 2021 (5.4kWp Hybrid Solar setup). They did it in one day. Very fast and efficient installation. 
              Big thanks to the crew, Technical Engineers and to Boss Drew.Great aftermarket service! 👍
            </h6>
            <p className="font-bold">Bobby Gasmen<br/>Parañaque City</p>
          </div>
          */}
        </div>
          <a href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" className="relative z-10 w-50 mx-auto bg-green-700 text-white p-4 rounded-xl">Message us now</a>
      </div>

      <Footer />
</>
    );
}

export default Home