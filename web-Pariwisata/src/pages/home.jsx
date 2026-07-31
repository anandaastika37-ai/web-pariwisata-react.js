import { useState } from "react";
import MainLayout from "../layout/MainLayout.jsx";
import backgroundWebsite from "../assets/backgroundWebsite.jpeg";
import forHomePage from "../assets/forHomePage.png" 
import partner1 from "../assets/partner1.jpg";
import partner2 from "../assets/partner2.jpg";
import partner3 from "../assets/partner3.jpg";
import partner4 from "../assets/partner4.jpg";
import tour1 from "../assets/tour1.jpg";
import tour2 from "../assets/tour2.jpg";
import tour3 from "../assets/tour3.jpg";
import tour4 from "../assets/tour4.jpg";
import carRent from "../assets/car-rent.jpg";
import carRent2 from "../assets/car-rent2.jpg";
import hotel from "../assets/hotel.jpg";
import dance from "../assets/dance.png";
import costomerService from "../assets/costomer-service.png";
import bestPrice from "../assets/best-price.png";
import driving from "../assets/social-interaction-while-driving.png";
import gwk from "../assets/gwk.jpg"
import panglipuran from "../assets/penglipuran.jpg"
import ubud from "../assets/ubud-royal-palace.jpg"
import uluwatu from "../assets/uluwatu-temple.jpg"
import guide from "../assets/Guide.png"
import driver from "../assets/driver.png"

import { faFire } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { faTicket } from "@fortawesome/free-solid-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faVanShuttle } from "@fortawesome/free-solid-svg-icons";
import { faUmbrellaBeach } from "@fortawesome/free-solid-svg-icons";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { faBed } from "@fortawesome/free-solid-svg-icons";
import { faCarSide } from "@fortawesome/free-solid-svg-icons";
import { faHotel } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Home(){
    const [activeTab, setActiveTab] = useState("tour");
    const tourImage = [
        {key : 1 , img : tour1 , left : 'right-30' , rotate : 'rotate-5'},
        {key : 2 , img : tour2 , left : 'right-40' , rotate : '-rotate-0'},
        {key : 3 , img : tour3 , left : 'right-50' , rotate : '-rotate-5'},
        {key : 4 , img : tour4 , left : 'right-60' , rotate : '-rotate-10'}
    ];
    const recomendTour = [
        {key : 1  , tour : 'Beach Tour' , rating : 5 , place : 'Kuta Beach' , duration : 'Full Day' , guestMax : 'Private' , price : 1000000},
        {key : 2  , tour : 'Mountain Tour' , rating : 4 , place : 'Kintamani Mountain' , duration : '12 Hours' , guestMax : 'Group' , price : 1500000},
        {key : 3  , tour : 'Culture Tour' , rating : 5 , place : 'Panglipuran Village' , duration : '8 Hours' , guestMax : 'Private' , price : 900000}
    ]
    const featuresSection = [
        {key : 1 , icon : dance , title : 'Local Experiences' , description : 'Carefully selected tours and activities.'},
        {key : 2 , icon : driving , title : 'Easy Transportation' , description : 'Car rentals and transfers available.'},
        {key : 3 , icon : costomerService , title : '24/7 Customer Support' , description : 'Assistance whenever you need it.'},
        {key : 4 , icon : bestPrice , title : 'Best Price Guarantee' , description : 'Competitive prices with no hidden fees.'}
    ]
    const populerTour = [
        {key : 1 , img : gwk , name : 'Garuda Wisnu Kencana Cultural Park' , price : 250000 , place : 'Kuta Selatan , Badung' , rating : 4},
        {key : 2 , img : panglipuran , name : 'Penglipuran Tourism Village' , price : 100000 , place : 'Bangli , Bangli' , rating : 5},
        {key : 3 , img : uluwatu , name : 'Uluwatu Temple' , price : 400000 , place : 'Kuta Selatan , Badung' , rating : 5},
        {key : 4 , img : ubud , name : 'Ubud Royal Palace' , price : 200000 , place : 'Ubud , Gianyar' , rating : 4}
    ]
    return(
        <div className="w-full h-screen bg-no-repeat bg-cover" style={{ backgroundImage : `url(${backgroundWebsite})` }}>
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-sky-50"></div>
        <MainLayout>
            <div className="conten-container h-screen z-10 relative flex">
                <div className="left-side w-[60%] h-[90vh] flex flex-col items-center justify-center gap-8 ">
                    <div className="w-[80%] flex items-start justify-center flex-col">
                        <span className="parisienne text-7xl text-white font-semibold">Bali Paradise</span>
                        <h2 className="text-7xl font-medium Roboto w-[80%] text-gray-50"><span className="text-8xl font-bold Montserrat">Your Journey</span> Begins in Paradise</h2>
                        <p className="text-gray-100 text-xl Poppins font-light mt-6">Experience the magic of Bali through exclusive tours, luxury destinations, and authentic cultural adventures. Let every moment become a lifelong memory.</p>
                    </div>
                    <div className="home-search w-[80%] flex justify-start gap-2">
                        <input type="text" placeholder="Find your destination" className="bg-white w-[40%] p-2 rounded-md outline-none"/>
                        <button className="bg-blue-900 p-2 rounded-md hover:bg-sky-700 ease-in transition delay-70 cursor-pointer"><FontAwesomeIcon icon={faSearch} style={{ color:'white' }}/></button>
                    </div>
                    <div className="button-home w-[80%] flex justify-start gap-5">
                        <button className="bg-blue-900 text-xl font-medium text-white py-2 px-8 rounded-md flex items-center gap-3 shadow hover:bg-sky-700 ease-in transition delay-70 cursor-pointer"><FontAwesomeIcon icon={faVanShuttle} />Explore</button>
                        <button className="text-xl font-medium text-white py-2 px-8 rounded-md flex items-center gap-3 shadow border border-white hover:bg-white hover:text-blue-600 ease-in transition delay-70 cursor-pointer"><FontAwesomeIcon icon={faHotel} />Booking</button>

                    </div>
                </div>
                <div className="right-side w-[40%] flex items-center justify-start">
                    <div className="flex relative w-[95%]">
                    <img src={forHomePage} alt="gambar" className="mb-10"/>
                    <div className="card-partner flex items-center justify-around gap-10 absolute w-[45%] h-40 bg-white z-20 bottom-20 right-20  rounded-md border border-gray-200">
                        <div className="">
                            <ul className="flex items-center h-40">
                                <li><img src={partner2} alt="" className="w-12 border-2 border-white rounded-full absolute left-5 top-10" /></li>
                                <li><img src={partner3} alt="" className="w-12 border-2 border-white rounded-full absolute left-9 top-10" /></li>
                                <li><img src={partner4} alt="" className="w-12 border-2 border-white rounded-full absolute left-13 top-10" /></li>
                                <li><img src={partner1} alt="" className="w-12 border-2 border-white rounded-full absolute left-17 top-10" /></li>
                            </ul>
                        </div>
                        <div className=" w-[50%] max-h-30 h-40">
                            <h4 className="Montserrat font-bold text-sm/4 text-gray-600">Trusted by Leading Partners</h4>
                            <p className="text-xs/3.5 mt-1 text-gray-400">Working together with the best travel companies in Bali.</p>
                            <div className="flex items-center justify-between mt-1.5">
                            <span className="text-sm/4 Roboto text-gray-800"><span className="font-bold text-blue-500 text-2xl">10+</span> <br /> Partners</span>
                            <span className="text-sm/4 Roboto text-gray-800"><span className="font-bold text-blue-500 text-2xl">1000+</span> <br /> Travelers</span>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>
                <div className="bg-sky-50 w-full h-[290vh] relative z-10 flex items-center justify-center">
                    <div className="bg-white flex flex-col justify-center  items-center border rounded-xl shadow-md shadow-gray-200 border-gray-200 w-11/12 h-[50vh] z-30 absolute -top-20">
                        <div className="w-[95%] flex items-center justify-start">
                            <ul className="flex items-center justify-start gap-15 border-x px-10 py-3 border-t border-gray-200 rounded-t-xl">
                                <li onClick={() => setActiveTab("tour")} className={`flex gap-2 items-center Montserrat font-semibold text-sm hover:text-blue-800 cursor-pointer ${activeTab === "tour" ? "text-blue-800" : "text-gray-500"}`}><FontAwesomeIcon color="#0B5FB3" icon={faUmbrellaBeach}/>Recommend Tour</li>
                                <li onClick={() => setActiveTab("car")} className={`flex gap-2 items-center Montserrat font-semibold text-sm hover:text-blue-800 cursor-pointer ${activeTab === "car" ? "text-blue-800" : "text-gray-500"}`}><FontAwesomeIcon color="#0B5FB3" icon={faCarSide}/>Car Rentals</li>
                                <li onClick={() => setActiveTab("hotel")} className={`flex gap-2 items-center Montserrat font-semibold text-sm hover:text-blue-800 cursor-pointer ${activeTab === "hotel" ? "text-blue-800" : "text-gray-500"}`}><FontAwesomeIcon color="#0B5FB3" icon={faBed}/>Hotel</li>
                            </ul>
                        </div>
                        <div className="w-[95%] h-[80%] flex items-center border border-gray-100 rounded-b-2xl p-3">
                        <div className={`tour w-full h-full flex items-center ${activeTab === "tour" ? "" : "hidden"}`}>
                        <div className="w-[70%] h-full flex flex-col justify-around">
                            <h2 className="text-2xl Montserrat font-semibold text-gray-600">Weekly recommendations</h2>
                            <p className="text-gray-400">Discover breathtaking destinations and unforgettable adventures across the Island of the Gods.</p>
                           <div className=" flex gap-4 my-2">
                            <span className="bg-amber-100 text-sm px-2 text-amber-800 rounded-sm">#Discount</span>
                            <span className="bg-blue-100 text-sm px-2 text-blue-800 rounded-sm">#Recommendation</span>
                           </div>
                            <span></span>
                            <div className="flex w-full h-[60%]">
                                <div className="w-full h-full flex items-center justify-around gap-5 border border-gray-200 p-4 rounded-xl">
                                {recomendTour.map(tour => (
                                    <div key={tour.key} className="flex flex-col w-[35%] h-full items-start justify-around border-r border-gray-200">
                                        <h2 className="font-bold Montserrat text-xl text-gray-600">{tour.place}</h2>
                                        <h3  className="bg-sky-100 border-l-2 border-teal-800 px-2 py-1 rounded-md text-xs font-medium text-teal-700 Poppins">{tour.tour}</h3>
                                        <span  className="">{Array.from({length : tour.rating} , (_,index) => (<FontAwesomeIcon key={index} icon={faStar} color="#F0C118"/>) )}</span>
                                        <div className="flex flex-col">
                                        <span  className="text-gray-500 flex items-center justify-center gap-1 text-xs"><FontAwesomeIcon icon={faClock} />{tour.duration}</span>
                                        <span  className="text-gray-500 text-xs">{tour.guestMax}</span>
                                        <span className="text-gray-700 font-bold text-md">Rp {tour.price.toLocaleString('id-ID')}</span>
                                        </div>
                                        <button className="border border-teal-700 rounded-md font-semibold hover:bg-teal-800 hover:text-white text-teal-700 px-2 py-1 text-xs flex items-center justify-center gap-2 cursor-pointer"><FontAwesomeIcon icon={faTicket} />Get Now</button>
                                    </div>
                                ))}
                                </div>
                            </div>
                            </div>
                                <div className="flex justify-center items-center list-none relative w-[30%] h-70">
                                    {tourImage.map(img => (
                                        <li key={img.key} className={`absolute ${img.left} ${img.rotate} top-0`}><img src={img.img} alt="" className="w-45 h-70 rounded-xl "/></li>
                                    ))}
                                </div>
                        </div>
                        <div className={`car-rental w-full h-full flex items-center ${activeTab === "car" ? "" : "hidden"}`}>
                            <div className="w-[30%] flex max-h-[95%] justify-center">
                                <img src={carRent} alt="" className="w-60 rounded-3xl"/>
                                <img src={carRent2} alt="" className="w-60 rounded-4xl border-5 border-white -ml-30"/>
                            </div>
                            <div className="w-[70%]">
                                <h2 className="font-bold text-4xl text-gray-700 Montserrat">Driving Yourself</h2>
                                <span className="font-semibold text-2xl text-teal-700 italic ">"Your Perfect Ride for Every Bali Journey"</span>
                                <p className="text-gray-500 w-[80%] pl-4 border-l-2 border-teal-700">We partner with trusted local car rental providers to offer safe, comfortable, and reliable transportation across Bali. Whether you prefer self-drive or a professional driver, we ensure every journey is smooth and enjoyable.</p>
                                <div className="">
                                    <span></span>
                                </div>
                                <div className="flex gap-5 my-2">
                                    <span className="bg-sky-50 p-2 rounded-md text-teal-700 font-medium">Automatic</span>
                                    <span className="bg-sky-50 p-2 rounded-md text-teal-700 font-medium">Manual</span>
                                </div>
                                <div className="relative flex justify-around items-center border border-gray-200 rounded-xl">
                                <ul className="flex items-center justify-center w-[15%] h-30">
                                    <li><img src={partner2} alt="" className="w-15 border-2 border-white rounded-full absolute left-5 top-6" /></li>
                                    <li><img src={partner3} alt="" className="w-15 border-2 border-white rounded-full absolute left-9 top-6" /></li>
                                    <li><img src={partner4} alt="" className="w-15 border-2 border-white rounded-full absolute left-13 top-6" /></li>
                                    <li><img src={partner1} alt="" className="w-15 border-2 border-white rounded-full absolute left-17 top-6" /></li>
                                </ul>
                                <p className="w-[50%] text-gray-600">Choose from a wide range of vehicles designed to suit every travel need. From compact city cars and family MPVs to luxury SUVs and premium vans, we have the perfect ride to make your Bali journey comfortable and memorable.</p>
                                <div className="flex justify-center gap-5 w-[30%]">
                                    <span className="flex flex-col items-center font-semibold text-gray-700"><span  className="text-blue-500 text-4xl font-bold">100+</span> unit</span>
                                    <span className="flex flex-col items-center font-semibold text-gray-700"><span  className="text-blue-500 text-4xl font-bold">20+</span> Partner</span>
                                </div>
                                </div>
                                <button className="bg-teal-700 hover:bg-teal-600 cursor-pointer text-white font-medium my-3 px-6 py-1 rounded-md">Get Now</button>
                            </div>
                        </div>
                        <div className={`hotel w-full h-full flex items-center justify-between ${activeTab === "hotel" ? "" : "hidden"}`}>
                            <div className="flex flex-col items-start justify-around h-[99%] p-2">
                                <h2 className="text-4xl font-bold text-gray-600 Montserrat mb-3">Stay Comfortably in Bali</h2>
                                <p className="text-base/tight w-[80%] text-gray-400 pl-3 border-l-2 mb-3">Whether you're looking for a luxury resort, a cozy villa, or a budget-friendly hotel, our platform helps you find the perfect accommodation for every journey.</p>
                                <span>
                                    <span><FontAwesomeIcon icon={faStar} color="#F0C118"/></span>
                                    <span><FontAwesomeIcon icon={faStar} color="#F0C118"/></span>
                                    <span><FontAwesomeIcon icon={faStar} color="#F0C118"/></span>
                                    <span><FontAwesomeIcon icon={faStar} color="#F0C118"/></span>
                                    <span><FontAwesomeIcon icon={faStar} color="#F0C118"/></span>
                                </span>
                                <div className="flex items-center gap-6">
                                    <span className="flex flex-col items-center text-sky-500 font-semibold"><span className="text-3xl font-bold ">100+</span>Partner</span>
                                    <span className="flex flex-col items-center text-sky-500 font-semibold"><span className="text-3xl font-bold ">200+</span>Hotel</span>
                                </div>
                                <ul className="flex gap-2">
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Search hotels by location</li>
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Compare ratings and reviews</li>
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Find the best prices</li>
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Book instantly online</li>
                                </ul>
                                <ul className="flex gap-2">
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Get Many Discounts</li>
                                    <li className="bg-sky-100 font-semibold text-blue-400 py-1 px-3 rounded-xl">Get the lowest price</li>
                                </ul>
                                <button className="bg-teal-700 font-semibold text-white px-5 py-1 rounded-md mt-3 hover:bg-teal-600 cursor-pointer">See Now</button>
                            </div>
                            <div className="w-[25%]">
                                <img src={hotel} alt="" className="rounded-[50%] h-[40vh]"/>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className="card-popular bg-white w-[95%] h-[200vh] relative p-5 flex flex-col justify-around rounded-xl shadow-md">
                        <div className="flex items-center justify-around">
                            {featuresSection.map((section) => (
                            <div className="featuresSection flex items-center gap-5 p-5">
                                <img src={section.icon} alt="" className="w-24 bg-sky-100 p-4 rounded-3xl"/>
                                <div className="">
                                    <h3 className="Roboto font-bold text-2xl text-gray-500">{section.title}</h3>
                                    <p className="text-gray-400">{section.description}</p>
                                </div>
                            </div>
                            ))}
                        </div>
                        <div className="populer w-full h-[50%] flex flex-col justify-between p-4">
                        <div className="flex w-full justify-between mb-7">
                            <h2 className="text-3xl font-bold text-gray-700 Montserrat ">Popular Destination</h2>
                            <button className="border border-teal-600 text-teal-600 px-5 py-1 rounded-3xl font-bold hover:text-teal-400 hover:border-teal-400 cursor-pointer">See More &rarr;</button>
                        </div>
                        <div className="w-full h-[90%] flex items-center justify-around gap-3">
                            {populerTour.map(tour => (
                                <div key={tour.key} style={{backgroundImage : `url(${tour.img})`, backgroundPosition : 'center'}} className="w-[25%] h-full rounded-xl bg-no-repeat flex items-start justify-between flex-col bg-cover transition-all delay-700 ease-in hover:bg-size-[auto_800px]">
                                    <span className="bg-white text-gray-500 m-4 text-sm font-semibold px-4 py-1 rounded-xl"><FontAwesomeIcon icon={faFire} color="red"/> Populer</span>
                                    <div className="w-full bg-gray-800/20 backdrop-blur-xs  flex justify-between p-4 h-[25%] rounded-xl">
                                        <ul className="flex justify-between flex-col">
                                            <li className="Roboto text-white text-xl/tight font-bold w-[90%]">{tour.name}</li>
                                            <li className="Roboto text-white">{tour.place}</li>
                                        </ul>
                                        <ul className="flex items-end justify-between  flex-col">
                                            <li className="Roboto text-white font-medium"><FontAwesomeIcon icon={faStar} color="#FFFAFA"/>{tour.rating}/5</li>
                                            <li className="Poppins text-white font-bold text-xl">Rp {tour.price.toLocaleString('id-ID')}</li>
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                        </div>
                        <div className="about w-full h-[50%] flex justify-between">
                            <div className="w-[50%] p-5">
                                <h2 className="text-4xl font-bold text-gray-600 Montserrat">Why Choose Us?</h2>
                                <p className="text-gray-500 pl-4 mt-5 mb-7 border-l-2">At TourInBali, we believe that every journey should be more than just a vacation—it should be an unforgettable experience. We are passionate about showcasing the true beauty of Bali by connecting travelers with breathtaking landscapes, rich cultural heritage, and exciting adventures.</p>
                                <div className="flex items-center justify-between w-full gap-3">
                                    <span className="border border-gray-300 p-3 rounded-xl w-[50%] h-34">
                                        <h3 className="font-bold text-xl text-gray-800">Our Vision</h3>
                                        <p className="text-gray-500 mt-1">To become the most trusted travel partner for discovering the beauty and culture of Bali through unforgettable experiences.</p>
                                    </span>
                                    <span className="border border-gray-300 p-3 rounded-xl w-[50%] h-34">
                                        <h3 className="font-bold text-xl text-gray-800">Our Mission</h3>
                                        <p className="text-gray-500 mt-1">To provide authentic, safe, and unforgettable travel experiences while supporting local communities and preserving Bali's natural beauty.</p>
                                    </span>
                                </div>
                                <div className="flex w-full items-center justify-start gap-15 mt-7">
                                    <div className="flex gap-5">
                                        <ul>
                                            <li className="flex flex-col items-center mb-3 text-gray-500"><span className="text-3xl font-bold text-blue-500">10+</span>Years Experience</li>
                                            <li className="flex flex-col items-center text-gray-500"><span className="text-3xl font-bold text-blue-500">5000+</span>Happy Travelers</li>
                                        </ul>
                                        <ul>
                                            <li className="flex flex-col items-center mb-3 text-gray-500"><span className="text-3xl font-bold text-blue-500">100+</span>Tour Packages</li>
                                            <li className="flex flex-col items-center text-gray-500"><span className="text-3xl font-bold text-blue-500">4.9<FontAwesomeIcon icon={faStar} color="#F0C118" style={{ fontSize : '20px' }}/></span>Average Rating</li>
                                        </ul>
                                    </div>
                                    <ul>
                                        <li className="bg-sky-100 py-3 px-5 rounded-md text-blue-400 mb-5 font-semibold border-l-2">Experienced Guides</li>
                                        <li className="bg-sky-100 py-3 px-5 rounded-md text-blue-400 font-semibold border-l-2">Best Destinations</li>
                                    </ul>
                                    <ul>
                                        <li className="bg-sky-100 py-3 px-5 rounded-md text-blue-400 mb-5 font-semibold border-l-2">Flexible Schedule</li>
                                        <li className="bg-sky-100 py-3 px-5 rounded-md text-blue-400 font-semibold border-l-2">Comfortable Transport</li>
                                    </ul>
                                </div>

                            </div>
                            <div className="w-[35%]">
                                <img src={driver} alt="" className="rounded-2xl"/>
                            </div>
                        </div>
                        <div className="about w-full h-[50%] flex justify-between">
                            <div className="w-[30%]">
                                <img src={guide} alt="" className="rounded-2xl"/>
                            </div>
                            <div className="w-[65%]">
                                <h2 className="text-4xl font-bold text-gray-600 Montserrat">How It Works</h2>
                                <p className="text-gray-500 pl-4 mt-5 mb-7 border-l-2 w-[50%]">Booking your dream trip to Bali has never been easier. Follow these simple steps and get ready for an unforgettable adventure.</p>
                                <div className="flex justify-between h-[40vh]">
                                    <ul className="flex flex-col justify-between">
                                        <li className="bg-orange-100 w-[90%] p-4 border border-orange-700 rounded-xl">
                                            <span className="bg-orange-800 text-orange-100 px-3 py-1 rounded-md Montserrat font-bold text-3xl">1</span>
                                            <h3 className="font-bold text-xl text-orange-900 Montserrat mt-3.5">Choose Your Tour</h3>
                                            <p className="mt-1 text-orange-800 font-medium">Browse our collection of carefully selected tour packages and find the experience that matches your interests.</p>
                                        </li>
                                        <li className="bg-orange-100 w-[90%] p-4 border border-orange-700 rounded-xl">
                                            <span className="bg-orange-800 text-orange-100 px-3 py-1 rounded-md Montserrat font-bold text-3xl">2</span>
                                            <h3 className="font-bold text-xl text-orange-900 Montserrat mt-3.5">Book Your Trip</h3>
                                            <p className="mt-1 text-orange-800 font-medium">Select your preferred date, complete your booking, and receive instant confirmation with all the details.</p>
                                        </li>
                                    </ul>
                                    <ul className="flex flex-col justify-between">
                                        <li className="bg-orange-100 w-[90%] p-4 border border-orange-700 rounded-xl">
                                            <span className="bg-orange-800 text-orange-100 px-3 py-1 rounded-md Montserrat font-bold text-3xl">3</span>
                                            <h3 className="font-bold text-xl text-orange-900 Montserrat mt-3.5">Meet Your Guide</h3>
                                            <p className="mt-1 text-orange-800 font-medium">Our friendly local guide or driver will pick you up at the agreed location and ensure a comfortable journey.</p>
                                        </li>
                                        <li className="bg-orange-100 w-[90%] p-4 border border-orange-700 rounded-xl">
                                            <span className="bg-orange-800 text-orange-100 px-3 py-1 rounded-md Montserrat font-bold text-3xl">4</span>
                                            <h3 className="font-bold text-xl text-orange-900 Montserrat mt-3.5">Enjoy Your Adventure</h3>
                                            <p className="mt-1 text-orange-800 font-medium">Explore Bali's breathtaking destinations, capture unforgettable moments, and create memories that will last a lifetime.</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </MainLayout>
    </div>
    )
}