import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faPhone, faEnvelope, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faXTwitter, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
export default function Footer(){
      const quickLinks = [
        { key: 1, label: "Home", href: "#" },
        { key: 2, label: "Tour Packages", href: "#" },
        { key: 3, label: "Car Rentals", href: "#" },
        { key: 4, label: "Hotels", href: "#" },
        { key: 5, label: "About Us", href: "#" },
        { key: 6, label: "Contact", href: "#" },
    ];
 
    const destinations = [
        { key: 1, label: "Kuta Beach" },
        { key: 2, label: "Ubud Royal Palace" },
        { key: 3, label: "Uluwatu Temple" },
        { key: 4, label: "Garuda Wisnu Kencana" },
        { key: 5, label: "Penglipuran Village" },
    ];
 
    const socials = [
        { key: 1, icon: faInstagram, href: "#", label: "Instagram" },
        { key: 2, icon: faFacebookF, href: "#", label: "Facebook" },
        { key: 3, icon: faXTwitter, href: "#", label: "X" },
        { key: 4, icon: faWhatsapp, href: "#", label: "WhatsApp" },
    ];
  return(
    <>
 <footer className="w-full bg-gradient-to-b from-blue-950 to-gray-900 relative z-10 pt-10">
 
            {/* Main footer content */}
            <div className="w-11/12 mx-auto pb-10 pt-2 grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Brand */}
                <div className="flex flex-col gap-3">
                    <span className="parisienne text-4xl text-white">Bali Paradise</span>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        TourInBali connects travelers with breathtaking landscapes, rich culture, and
                        unforgettable adventures across the Island of the Gods.
                    </p>
                    <ul className="flex gap-3 mt-2">
                        {socials.map((social) => (
                            <li key={social.key}>
                                <a
                                    href={social.href}
                                    aria-label={social.label}
                                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-teal-600 transition ease-in delay-70"
                                >
                                    <FontAwesomeIcon icon={social.icon} />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
 
                {/* Quick Links */}
                <div>
                    <h4 className="Montserrat font-bold text-lg text-white mb-4">Quick Links</h4>
                    <ul className="flex flex-col gap-2">
                        {quickLinks.map((link) => (
                            <li key={link.key}>
                                <a href={link.href} className="text-gray-400 text-sm hover:text-teal-400 transition ease-in delay-70">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
 
                {/* Destinations */}
                <div>
                    <h4 className="Montserrat font-bold text-lg text-white mb-4">Popular Destinations</h4>
                    <ul className="flex flex-col gap-2">
                        {destinations.map((dest) => (
                            <li key={dest.key}>
                                <a href="#" className="text-gray-400 text-sm hover:text-teal-400 transition ease-in delay-70">
                                    {dest.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
 
                {/* Contact */}
                <div>
                    <h4 className="Montserrat font-bold text-lg text-white mb-4">Get In Touch</h4>
                    <ul className="flex flex-col gap-3">
                        <li className="flex items-start gap-3 text-gray-400 text-sm">
                            <FontAwesomeIcon icon={faLocationDot} className="mt-1 text-teal-500" />
                            Jl. Raya Ubud No.88, Gianyar, Bali, Indonesia
                        </li>
                        <li className="flex items-center gap-3 text-gray-400 text-sm">
                            <FontAwesomeIcon icon={faPhone} className="text-teal-500" />
                            +62 812 3456 7890
                        </li>
                        <li className="flex items-center gap-3 text-gray-400 text-sm">
                            <FontAwesomeIcon icon={faEnvelope} className="text-teal-500" />
                            hello@tourinbali.com
                        </li>
                    </ul>
                </div>
            </div>
 
            {/* Bottom bar */}
            <div className="border-t border-white/10">
                <div className="w-11/12 mx-auto py-5 flex items-center justify-between flex-wrap gap-3">
                    <p className="text-gray-500 text-xs">&copy; {new Date().getFullYear()} TourInBali. All rights reserved.</p>
                    <ul className="flex gap-6 text-gray-500 text-xs">
                        <li><a href="#" className="hover:text-teal-400 transition ease-in delay-70">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-teal-400 transition ease-in delay-70">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-teal-400 transition ease-in delay-70">Sitemap</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    </>
  )
}