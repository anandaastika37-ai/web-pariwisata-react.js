import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import MainLayout from "../layout/MainLayout.jsx";

// Destination lookup — in production, move this into a shared data file / API
// that both Destinations.jsx and Booking.jsx import, instead of duplicating it.
import gwk from "../assets/gwk.jpg";
import panglipuran from "../assets/penglipuran.jpg";
import uluwatu from "../assets/uluwatu-temple.jpg";
import ubud from "../assets/ubud-royal-palace.jpg";
import tanahLot from "../assets/tanah-lot.jpg";
import tegallalang from "../assets/tegallalang-rice-terrace.jpg";
import nusaPenida from "../assets/nusa-penida.jpg";
import kutaBeach from "../assets/kuta-beach.jpg";

import {
    faStar,
    faLocationDot,
    faChevronRight,
    faUser,
    faEnvelope,
    faPhone,
    faMinus,
    faPlus,
    faVanShuttle,
    faUtensils,
    faPersonWalking,
    faCreditCard,
    faBuildingColumns,
    faWallet,
    faTicket,
    faShieldHalved,
    faCircleCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const destinationsData = [
    { key: 1, name: "Uluwatu Temple", category: "Temple", location: "Kuta Selatan, Badung", rating: 4.8, price: 400000, img: uluwatu },
    { key: 2, name: "GWK Cultural Park", category: "Culture", location: "Kuta Selatan, Badung", rating: 4.6, price: 250000, img: gwk },
    { key: 3, name: "Penglipuran Village", category: "Culture", location: "Bangli, Bangli", rating: 4.9, price: 100000, img: panglipuran },
    { key: 4, name: "Ubud Royal Palace", category: "Culture", location: "Ubud, Gianyar", rating: 4.5, price: 200000, img: ubud },
    { key: 5, name: "Tanah Lot Temple", category: "Temple", location: "Tabanan", rating: 4.7, price: 60000, img: tanahLot },
    { key: 6, name: "Tegallalang Rice Terrace", category: "Nature", location: "Ubud, Gianyar", rating: 4.6, price: 50000, img: tegallalang },
    { key: 7, name: "Nusa Penida Island", category: "Beach", location: "Klungkung", rating: 4.9, price: 750000, img: nusaPenida },
    { key: 8, name: "Kuta Beach", category: "Beach", location: "Kuta, Badung", rating: 4.4, price: 0, img: kutaBeach },
];

const addons = [
    { key: "guide", label: "Private Local Guide", desc: "A personal guide for the full duration of your visit", price: 150000, icon: faPersonWalking },
    { key: "transport", label: "Round-trip Transport", desc: "Comfortable pick-up and drop-off from your hotel", price: 100000, icon: faVanShuttle },
    { key: "lunch", label: "Traditional Balinese Lunch", desc: "A local lunch set at a nearby restaurant", price: 75000, icon: faUtensils },
];

const paymentMethods = [
    { key: "card", label: "Credit / Debit Card", icon: faCreditCard },
    { key: "bank", label: "Bank Transfer", icon: faBuildingColumns },
    { key: "ewallet", label: "E-Wallet", icon: faWallet },
];

export default function Booking() {
    const { id } = useParams();
    const destination = destinationsData.find((d) => String(d.key) === id) || destinationsData[0];

    const todayStr = new Date().toISOString().split("T")[0];

    const [visitDate, setVisitDate] = useState("");
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [selectedAddons, setSelectedAddons] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [promoCode, setPromoCode] = useState("");
    const [formError, setFormError] = useState("");
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [bookingCode, setBookingCode] = useState("");

    const toggleAddon = (key) => {
        setSelectedAddons((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
    };

    const adultPrice = destination.price;
    const childPrice = Math.round(destination.price * 0.5);
    const ticketTotal = adults * adultPrice + children * childPrice;
    const addonsTotal = addons.filter((a) => selectedAddons.includes(a.key)).reduce((sum, a) => sum + a.price, 0);
    const serviceFee = 15000;
    const discount = promoCode.trim().toUpperCase() === "BALI10" ? Math.round(ticketTotal * 0.1) : 0;
    const total = ticketTotal + addonsTotal + serviceFee - discount;

    const handleConfirm = () => {
        if (!visitDate || !fullName.trim() || !email.trim() || !phone.trim()) {
            setFormError("Please fill in the visit date and your contact details before confirming.");
            return;
        }
        setFormError("");
        setBookingCode("BAL-" + Math.random().toString(36).slice(2, 8).toUpperCase());
        setIsConfirmed(true);
    };

    return (
        <div className="w-full bg-sky-50 min-h-screen pb-16">
            <MainLayout>
                {/* ===================== HEADER ===================== */}
                <div className="relative bg-blue-900 pt-28 pb-24 px-[5%] overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-72 h-72 bg-sky-700/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 max-w-2xl">
                        <span className="text-sky-200 Poppins text-sm flex items-center gap-2 mb-3 flex-wrap">
                            Home <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                            Destinations <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" />
                            <span className="text-white font-semibold">Booking</span>
                        </span>
                        <h1 className="text-4xl md:text-5xl font-bold text-white Montserrat mb-4">Complete Your Booking</h1>
                        <p className="text-sky-100 Poppins font-light text-lg max-w-xl">
                            You're one step away from visiting {destination.name}. Fill in your details below to secure your tickets.
                        </p>
                    </div>
                    <svg className="absolute bottom-0 left-0 w-full text-sky-50" viewBox="0 0 1440 60" fill="currentColor" preserveAspectRatio="none">
                        <path d="M0 60 L1440 60 L1440 30 Q720 0 0 30 Z" />
                    </svg>
                </div>

                {/* ===================== DESTINATION SUMMARY STRIP ===================== */}
                <section className="w-11/12 mx-auto -mt-16 relative z-20">
                    <div className="bg-white rounded-2xl shadow-md shadow-gray-200 border border-gray-200 p-5 flex flex-col sm:flex-row items-center gap-5">
                        <img src={destination.img} alt={destination.name} className="w-full sm:w-40 h-40 rounded-xl object-cover shrink-0" />
                        <div className="flex-1 w-full">
                            <span className="bg-sky-100 text-blue-900 text-[11px] font-semibold px-2.5 py-1 rounded-md">{destination.category}</span>
                            <h2 className="text-2xl font-bold text-gray-700 Montserrat mt-2">{destination.name}</h2>
                            <p className="text-gray-400 text-sm flex items-center gap-1 mt-1">
                                <FontAwesomeIcon icon={faLocationDot} />
                                {destination.location}
                            </p>
                            <span className="flex items-center gap-1 text-sm font-semibold text-gray-600 mt-2">
                                <FontAwesomeIcon icon={faStar} color="#F0C118" />
                                {destination.rating} <span className="text-gray-400 font-normal">rating</span>
                            </span>
                        </div>
                        <div className="text-center sm:text-right shrink-0">
                            <span className="text-xs text-gray-400 block">Price per person</span>
                            <span className="text-2xl font-bold text-blue-900 Poppins">
                                {destination.price === 0 ? "Free" : `Rp ${destination.price.toLocaleString("id-ID")}`}
                            </span>
                        </div>
                    </div>
                </section>

                {isConfirmed ? (
                    /* ===================== SUCCESS STATE ===================== */
                    <section className="w-11/12 mx-auto mt-8 flex justify-center">
                        <div className="bg-white rounded-2xl shadow-md shadow-gray-200 border border-gray-200 p-10 max-w-lg w-full text-center">
                            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                                <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 text-3xl" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-700 Montserrat mb-2">Booking Confirmed!</h2>
                            <p className="text-gray-400 mb-6">
                                Your trip to {destination.name} is booked. A confirmation has been sent to {email}.
                            </p>
                            <div className="bg-sky-50 rounded-xl p-4 mb-6 text-left flex flex-col gap-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Booking Code</span>
                                    <span className="font-bold text-blue-900 Montserrat">{bookingCode}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Destination</span>
                                    <span className="font-semibold text-gray-700">{destination.name}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Visit Date</span>
                                    <span className="font-semibold text-gray-700">{visitDate}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Guests</span>
                                    <span className="font-semibold text-gray-700">
                                        {adults} Adult{adults > 1 ? "s" : ""}
                                        {children > 0 ? `, ${children} Child${children > 1 ? "ren" : ""}` : ""}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm pt-2 border-t border-sky-100">
                                    <span className="text-gray-400">Total Paid</span>
                                    <span className="font-bold text-blue-900">Rp {total.toLocaleString("id-ID")}</span>
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Link
                                    to="/destinations"
                                    className="bg-blue-900 text-white font-semibold px-6 py-3 rounded-md hover:bg-sky-700 transition-colors cursor-pointer"
                                >
                                    Explore More Destinations
                                </Link>
                                <button
                                    onClick={() => setIsConfirmed(false)}
                                    className="border border-gray-200 text-gray-500 font-semibold px-6 py-3 rounded-md hover:border-blue-300 transition-colors cursor-pointer"
                                >
                                    Edit Booking
                                </button>
                            </div>
                        </div>
                    </section>
                ) : (
                    /* ===================== BOOKING FORM + ORDER SUMMARY ===================== */
                    <section className="w-11/12 mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {/* ---------- FORM (left, 2/3) ---------- */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                            {/* 1. Trip Details */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                                <h3 className="flex items-center gap-3 font-bold text-gray-700 Montserrat text-lg mb-5">
                                    <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm shrink-0">1</span>
                                    Trip Details
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                    <div>
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Visit Date</label>
                                        <input
                                            type="date"
                                            min={todayStr}
                                            value={visitDate}
                                            onChange={(e) => setVisitDate(e.target.value)}
                                            className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-blue-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Adults</label>
                                        <div className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-2">
                                            <button
                                                onClick={() => setAdults((a) => Math.max(1, a - 1))}
                                                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-blue-400 cursor-pointer"
                                            >
                                                <FontAwesomeIcon icon={faMinus} className="text-[10px]" />
                                            </button>
                                            <span className="text-sm font-semibold">{adults}</span>
                                            <button
                                                onClick={() => setAdults((a) => Math.min(10, a + 1))}
                                                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-blue-400 cursor-pointer"
                                            >
                                                <FontAwesomeIcon icon={faPlus} className="text-[10px]" />
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Children (under 12)</label>
                                        <div className="flex items-center justify-between border border-gray-200 rounded-lg px-4 py-2">
                                            <button
                                                onClick={() => setChildren((c) => Math.max(0, c - 1))}
                                                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-blue-400 cursor-pointer"
                                            >
                                                <FontAwesomeIcon icon={faMinus} className="text-[10px]" />
                                            </button>
                                            <span className="text-sm font-semibold">{children}</span>
                                            <button
                                                onClick={() => setChildren((c) => Math.min(10, c + 1))}
                                                className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-blue-400 cursor-pointer"
                                            >
                                                <FontAwesomeIcon icon={faPlus} className="text-[10px]" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 2. Visitor Information */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                                <h3 className="flex items-center gap-3 font-bold text-gray-700 Montserrat text-lg mb-5">
                                    <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm shrink-0">2</span>
                                    Visitor Information
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Full Name</label>
                                        <div className="relative">
                                            <FontAwesomeIcon icon={faUser} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={(e) => setFullName(e.target.value)}
                                                placeholder="e.g. John Doe"
                                                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-400"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Phone Number</label>
                                        <div className="relative">
                                            <FontAwesomeIcon icon={faPhone} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                                            <input
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="e.g. +62 812 3456 7890"
                                                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-400"
                                            />
                                        </div>
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="text-sm font-medium text-gray-600 mb-2 block">Email Address</label>
                                        <div className="relative">
                                            <FontAwesomeIcon icon={faEnvelope} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="e.g. john@email.com"
                                                className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-400"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* 3. Add-ons */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                                <h3 className="flex items-center gap-3 font-bold text-gray-700 Montserrat text-lg mb-5">
                                    <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm shrink-0">3</span>
                                    Enhance Your Trip
                                </h3>
                                <div className="flex flex-col gap-3">
                                    {addons.map((a) => (
                                        <label
                                            key={a.key}
                                            className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition-colors ${
                                                selectedAddons.includes(a.key) ? "border-blue-400 bg-sky-50" : "border-gray-200 hover:border-gray-300"
                                            }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={selectedAddons.includes(a.key)}
                                                onChange={() => toggleAddon(a.key)}
                                                className="w-4 h-4 accent-blue-900 shrink-0"
                                            />
                                            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center border border-gray-100 shrink-0">
                                                <FontAwesomeIcon icon={a.icon} className="text-blue-900" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold text-sm text-gray-700">{a.label}</h4>
                                                <p className="text-xs text-gray-400">{a.desc}</p>
                                            </div>
                                            <span className="font-bold text-blue-900 text-sm Poppins shrink-0">+Rp {a.price.toLocaleString("id-ID")}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* 4. Payment Method */}
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                                <h3 className="flex items-center gap-3 font-bold text-gray-700 Montserrat text-lg mb-5">
                                    <span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center text-sm shrink-0">4</span>
                                    Payment Method
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {paymentMethods.map((p) => (
                                        <label
                                            key={p.key}
                                            className={`flex flex-col items-center gap-2 border rounded-xl p-4 cursor-pointer transition-colors ${
                                                paymentMethod === p.key ? "border-blue-400 bg-sky-50" : "border-gray-200 hover:border-gray-300"
                                            }`}
                                        >
                                            <input type="radio" name="payment" checked={paymentMethod === p.key} onChange={() => setPaymentMethod(p.key)} className="hidden" />
                                            <FontAwesomeIcon icon={p.icon} className="text-blue-900 text-xl" />
                                            <span className="text-sm font-medium text-gray-600 text-center">{p.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ---------- ORDER SUMMARY (right, sticky) ---------- */}
                        <div className="lg:sticky lg:top-24">
                            <div className="bg-white rounded-2xl border border-gray-200 shadow-md shadow-gray-200 p-6">
                                <h3 className="font-bold text-gray-700 Montserrat text-lg mb-5">Order Summary</h3>

                                <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
                                    <img src={destination.img} alt={destination.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                                    <div className="min-w-0">
                                        <h4 className="font-semibold text-sm text-gray-700 truncate">{destination.name}</h4>
                                        <p className="text-xs text-gray-400">{visitDate || "Select a date"}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2 text-sm mb-4">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Adults x{adults}</span>
                                        <span>Rp {(adults * adultPrice).toLocaleString("id-ID")}</span>
                                    </div>
                                    {children > 0 && (
                                        <div className="flex justify-between text-gray-500">
                                            <span>Children x{children}</span>
                                            <span>Rp {(children * childPrice).toLocaleString("id-ID")}</span>
                                        </div>
                                    )}
                                    {addons
                                        .filter((a) => selectedAddons.includes(a.key))
                                        .map((a) => (
                                            <div key={a.key} className="flex justify-between text-gray-500">
                                                <span>{a.label}</span>
                                                <span>Rp {a.price.toLocaleString("id-ID")}</span>
                                            </div>
                                        ))}
                                    <div className="flex justify-between text-gray-500">
                                        <span>Service Fee</span>
                                        <span>Rp {serviceFee.toLocaleString("id-ID")}</span>
                                    </div>
                                    {discount > 0 && (
                                        <div className="flex justify-between text-emerald-500 font-medium">
                                            <span>Promo (BALI10)</span>
                                            <span>-Rp {discount.toLocaleString("id-ID")}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="mb-4">
                                    <input
                                        type="text"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        placeholder="Promo code"
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400"
                                    />
                                    <p className="text-[11px] text-gray-300 mt-1.5">Try BALI10 for 10% off tickets</p>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t border-gray-100 mb-5">
                                    <span className="font-bold text-gray-700 Montserrat">Total</span>
                                    <span className="font-bold text-blue-900 text-xl Montserrat">Rp {total.toLocaleString("id-ID")}</span>
                                </div>

                                {formError && <p className="text-red-500 text-xs mb-3">{formError}</p>}

                                <button
                                    onClick={handleConfirm}
                                    className="w-full bg-teal-700 hover:bg-teal-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
                                >
                                    <FontAwesomeIcon icon={faTicket} /> Confirm & Pay
                                </button>

                                <div className="flex items-center justify-center gap-5 mt-5 pt-5 border-t border-gray-100">
                                    <span className="flex items-center gap-1 text-[11px] text-gray-400">
                                        <FontAwesomeIcon icon={faShieldHalved} /> Secure Payment
                                    </span>
                                    <span className="flex items-center gap-1 text-[11px] text-gray-400">
                                        <FontAwesomeIcon icon={faCircleCheck} /> Instant Confirmation
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </MainLayout>
        </div>
    );
}