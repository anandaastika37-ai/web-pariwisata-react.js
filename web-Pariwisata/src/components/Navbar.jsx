import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { faHouse } from "@fortawesome/free-solid-svg-icons";
import { faCircleInfo } from "@fortawesome/free-solid-svg-icons";
import { faTicket } from "@fortawesome/free-solid-svg-icons";
import { faMapLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faHeadset } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import logoBrand from '../assets/logoBrand.png';
import { useActionState } from "react";
import {useState , useEffect} from 'react';
import '../css/index.css'
import { Link } from "react-router-dom";

export default function Navbar() {
const phoneSize = 750
const [isDesktop , setInDesktop ] = useState(window.innerWidth >= phoneSize);
useEffect(() => {
  const hendleResize = () => {
    setInDesktop(window.innerWidth >= phoneSize);
  };
  window.addEventListener('resize' , hendleResize);
  return () =>{
    window.removeEventListener('resize' , hendleResize);
  }
},[]) 

const [openMenu, setOpenMenu] = useState(false);
function humburgerMenu() {
  setOpenMenu(!openMenu);
}


const navbarList = [
  {
    id : 1 , 
    icon : faHouse,
    text : 'Home',
    link : '/'
  } ,
  {
    id : 2 , 
    icon :faCircleInfo,
    text : 'About',
    link : '/'
  } , 
  {
    id : 3 , 
    icon :faTicket,
    text : 'Booking',
    link : '/booking'
  } , 
  {
    id : 4 , 
    icon :faMapLocationDot,
    text : 'Destination',
    link : '/destination'
  } , 
  {
    id : 5 , 
    icon :faHeadset,
    text : 'Service',
    link : '/service'
  }
];
 return(
  <>
    <nav className="nav-container flex items-center justify-between w-full bg-white border border-gray-100 h-12 p-8 fixed z-20">
      <div className="logo flex items-center justify-between gap-3">
        <img src={logoBrand} alt="" className="w-8 md:w-11" />
        <div className="text-logo">
          <span className="text-lg font-semibold text-gray-700 Montserrat md:text-xl">Tour</span>
          <span className="text-lg font-bold text-blue-800 Montserrat md:text-xl">InBali</span>
        </div>
      </div>
      <div className="navigasi flex items-center justify-between gap-8 ">
        <ul className={`
        bg-white
          flex flex-col gap-12 absolute top-18 transition-all ease-in-out duration-300 ${openMenu ? "right-2 opacity-100" : "right-0 opacity-0"} border border-gray-100
          p-5 rounded-l-xl
          h-auto
          md:flex md:flex-row md:static md:bg-transparent md:h-auto md:opacity-100 md:border-none
          `}>
          {isDesktop
          ? navbarList.map(list => (
          <li key={list.id} className="flex items-center gap-3 text-md Roboto font-normal text-gray-600">
            <Link to={list.link} className="flex items-center gap-3 text-md Roboto font-normal text-gray-600">
            <FontAwesomeIcon icon={list.icon} style={{ color: "#4F5DB8" }}/>
            <span
              className="
                text-gray-400
                hover:text-blue-900
                relative
                cursor-pointer
                before:content-['']
                before:absolute
                before:left-0
                before:-bottom-1
                before:w-full
                before:h-0.5
                before:opacity-0
                before:bg-blue-900
                before:transition-all
                before:duration-200 
                before:ease-in-out 
                hover:before:opacity-100
              "
            >
              {list.text}
            </span>
            
            </Link>
          </li>
          ))
          : navbarList.map(list => (
            <li className="
                relative
                cursor-pointer
                before:content-['']
                before:absolute
                before:-right-2
                before:bottom-0
                before:w-1
                before:rounded-4xl
                before:opacity-0
                before:h-full
                before:bg-blue-400
                before:transition-all
                before:duration-300 
                before:ease-in-out 
                hover:before:opacity-100" key={list.id}>
                  
                 <Link to={list.link}><FontAwesomeIcon icon={list.icon} style={{ color : '#3C94F0'}} /></Link></li>
          ))
         }
        </ul>
        {isDesktop ?
        <div className="login-user w-[15%]">
          <button className="bg-blue-700 text-white px-5 py-1.5 text-[13px] font-bold rounded-sm hover:bg-blue-500 cursor-pointer">Login</button>
        </div>
        : ''
        }
      </div>
      {!isDesktop ?
      <div className="btn-navbar flex items-center gap-4">
        <div className="login-user">
          <button className="bg-blue-700 text-white px-3 py-1 text-[10px] font-bold rounded-sm hover:bg-blue-500 cursor-pointer">Login</button>
        </div>
        <div className="menu-icon md:hidden cursor-pointer" onClick={humburgerMenu}>
          <FontAwesomeIcon icon={faBars} />
        </div>
      </div>: ''
      }
    </nav>
  </>
 )
}