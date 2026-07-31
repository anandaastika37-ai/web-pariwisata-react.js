import { useState } from "react";
import MainLayout from "../layout/MainLayout.jsx";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

// Destinations reused from the Home page assets
import gwk from "../assets/gwk.jpg";
import panglipuran from "../assets/penglipuran.jpg";
import uluwatu from "../assets/uluwatu-temple.jpg";
import ubud from "../assets/ubud-royal-palace.jpg";

// NEW destinations — add these 4 images to src/assets (same aspect ratio ~4:3 as the ones above)
import tanahLot from "../assets/tanah-lot.jpg";
import tegallalang from "../assets/tegallalang-rice-terrace.jpg";
import nusaPenida from "../assets/nusa-penida.jpg";
import kutaBeach from "../assets/kuta-beach.jpg";

import {
    faFire,
    faStar,
    faTicket,
    faSearch,
    faLocationDot,
    faArrowTrendUp,
    faNewspaper,
    faQuoteLeft,
    faPhone,
    faHeart,
    faMapLocationDot,
    faUsers,
    faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Custom tooltip for the visitor trend chart, styled to match the site's palette
function VisitorTooltip({ active, payload, label }) {
    if (!active || !payload || !payload.length) return null;
    return (
        <div className="bg-blue-900 text-white text-xs px-3 py-2 rounded-lg shadow-lg">
            <p className="font-semibold Montserrat mb-0.5">{label} 2026</p>
            <p className="text-sky-200">{payload[0].value.toLocaleString("id-ID")} visitors</p>
        </div>
    );
}

export default function Destination() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("popular");
    const [visibleCount, setVisibleCount] = useState(8);
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (key) => {
        setFavorites((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
    };

    const stats = [
        { key: 1, icon: faMapLocationDot, value: "150+", label: "Destinations Listed", trend: null },
        { key: 2, icon: faUsers, value: "12K+", label: "Monthly Visitors", trend: "+12.4%" },
        { key: 3, icon: faStar, value: "4.8", label: "Average Rating", trend: "+0.2" },
        { key: 4, icon: faTicket, value: "98%", label: "Tickets Confirmed", trend: "+3.1%" },
    ];

    const visitorTrend = [
        { month: "Feb", visitors: 6200 },
        { month: "Mar", visitors: 7100 },
        { month: "Apr", visitors: 8450 },
        { month: "May", visitors: 9800 },
        { month: "Jun", visitors: 11200 },
        { month: "Jul", visitors: 12400 },
    ];

    const trending = [
        { key: 1, name: "Uluwatu Temple", visits: "2,400+ views this week", img: uluwatu },
        { key: 2, name: "GWK Cultural Park", visits: "1,980+ views this week", img: gwk },
        { key: 3, name: "Tegallalang Rice Terrace", visits: "1,750+ views this week", img: tegallalang },
    ];

    const news = [
        {
            key: 1,
            category: "Ticket Info",
            date: "Jul 28, 2026",
            title: "Uluwatu Temple Entry Price Update Starting August",
            img: uluwatu,
        },
        {
            key: 2,
            category: "Event",
            date: "Jul 25, 2026",
            title: "Bali Arts Festival Comes to Ubud Royal Palace",
            img: ubud,
        },
        {
            key: 3,
            category: "Announcement",
            date: "Jul 20, 2026",
            title: "GWK Extends Opening Hours for the Holiday Season",
            img: gwk,
        },
    ];

    const categories = ["All", "Beach", "Culture", "Nature", "Temple"];

    const destinations = [
        { key: 1, name: "Uluwatu Temple", category: "Temple", location: "Kuta Selatan, Badung", rating: 4.8, price: 400000, img: uluwatu, popular: true },
        { key: 2, name: "GWK Cultural Park", category: "Culture", location: "Kuta Selatan, Badung", rating: 4.6, price: 250000, img: gwk, popular: true },
        { key: 3, name: "Penglipuran Village", category: "Culture", location: "Bangli, Bangli", rating: 4.9, price: 100000, img: panglipuran, popular: false },
        { key: 4, name: "Ubud Royal Palace", category: "Culture", location: "Ubud, Gianyar", rating: 4.5, price: 200000, img: ubud, popular: false },
        { key: 5, name: "Tanah Lot Temple", category: "Temple", location: "Tabanan", rating: 4.7, price: 60000, img: tanahLot, popular: true },
        { key: 6, name: "Tegallalang Rice Terrace", category: "Nature", location: "Ubud, Gianyar", rating: 4.6, price: 50000, img: tegallalang, popular: false },
        { key: 7, name: "Nusa Penida Island", category: "Beach", location: "Klungkung", rating: 4.9, price: 750000, img: nusaPenida, popular: true },
        { key: 8, name: "Kuta Beach", category: "Beach", location: "Kuta, Badung", rating: 4.4, price: 0, img: kutaBeach, popular: false },
    ];

    const testimonials = [
        { key: 1, initial: "S", name: "Sarah M.", trip: "Solo Traveler, Australia", quote: "Booking tickets for Uluwatu was so easy, and the sunset view was unforgettable." },
        { key: 2, initial: "J", name: "James K.", trip: "Family Trip, UK", quote: "The catalog made it simple to compare destinations and prices before we even left home." },
        { key: 3, initial: "A", name: "Aiko T.", trip: "Group Trip, Japan", quote: "Great support team — they helped us plan the perfect 5-day Bali itinerary." },
    ];

    const filteredDestinations = destinations
        .filter((d) => {
            const matchCategory = activeCategory === "All" || d.category === activeCategory;
            const matchSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCategory && matchSearch;
        })
        .sort((a, b) => {
            if (sortBy === "price-low") return a.price - b.price;
            if (sortBy === "price-high") return b.price - a.price;
            if (sortBy === "rating") return b.rating - a.rating;
            if (a.popular === b.popular) return 0;
            return a.popular ? -1 : 1;
        });

    return (
        <div className="w-full bg-sky-50 min-h-screen pb-10">
            <MainLayout>
                {/* ===================== HEADER ===================== */}
                <div className="relative bg-blue-900 pt-28 pb-24 px-[5%] overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-72 h-72 bg-sky-700/30 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 max-w-2xl">
                        <span className="text-sky-200 Poppins text-sm flex items-center gap-2 mb-3">
                            Home <FontAwesomeIcon icon={faChevronRight} className="text-[10px]" /> <span className="text-white font-semibold">Destinations</span>
                        </span>
                        <span className="parisienne text-5xl text-sky-200 block leading-none">Discover</span>
                        <h1 className="text-5xl font-bold text-white Montserrat mt-1 mb-4">Bali's Best Destinations</h1>
                        <p className="text-sky-100 Poppins font-light text-lg max-w-xl">
                            Browse and book tickets to Bali's top beaches, temples, and cultural sites, all in one catalog.
                        </p>
                    </div>
                    <svg className="absolute bottom-0 left-0 w-full text-sky-50" viewBox="0 0 1440 60" fill="currentColor" preserveAspectRatio="none">
                        <path d="M0 60 L1440 60 L1440 30 Q720 0 0 30 Z" />
                    </svg>
                </div>

                {/* ===================== SECTION 1: OVERVIEW + CHART (statistik sebagai diagram) ===================== */}
                <section className="w-11/12 mx-auto -mt-16 relative z-20">
                    <div className="bg-white rounded-2xl shadow-md shadow-gray-200 border border-gray-200 p-6 md:p-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-6">
                            <div className="shrink-0">
                                <h3 className="text-xl font-bold text-gray-700 Montserrat">Destination Overview</h3>
                                <p className="text-gray-400 text-sm mt-1">Visitor trend, Feb – Jul 2026</p>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-5 lg:gap-x-10">
                                {stats.map((s) => (
                                    <div key={s.key} className="flex items-center gap-3">
                                        <div className="w-11 h-11 rounded-xl bg-sky-50 flex items-center justify-center shrink-0">
                                            <FontAwesomeIcon icon={s.icon} className="text-blue-900" />
                                        </div>
                                        <div>
                                            <div className="flex items-baseline gap-1.5">
                                                <h4 className="text-xl font-bold text-gray-700 Montserrat leading-none">{s.value}</h4>
                                                {s.trend && (
                                                    <span className="text-[11px] font-semibold text-emerald-500 flex items-center gap-0.5">
                                                        <FontAwesomeIcon icon={faArrowTrendUp} className="text-[10px]" />
                                                        {s.trend}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-gray-400 text-[11px] mt-1 whitespace-nowrap">{s.label}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="w-full h-52">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={visitorTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#0B5FB3" stopOpacity={0.35} />
                                            <stop offset="100%" stopColor="#0B5FB3" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid vertical={false} stroke="#F1F5F9" />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                                    <YAxis hide />
                                    <Tooltip content={<VisitorTooltip />} />
                                    <Area type="monotone" dataKey="visitors" stroke="#0B5FB3" strokeWidth={2.5} fill="url(#visitorGradient)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </section>

                {/* ===================== TRENDING + NEWS ===================== */}
                <section className="w-11/12 mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-white rounded-2xl shadow-md shadow-gray-200 border border-gray-200 p-5">
                        <h3 className="font-bold text-gray-700 Montserrat text-lg flex items-center gap-2 mb-4">
                            <FontAwesomeIcon icon={faArrowTrendUp} color="#0B5FB3" /> Trending This Week
                        </h3>
                        <ul className="flex flex-col gap-4">
                            {trending.map((t, index) => (
                                <li key={t.key} className="flex items-center gap-3">
                                    <span className="text-2xl font-bold Montserrat text-gray-200 w-6 shrink-0">{index + 1}</span>
                                    <img src={t.img} alt={t.name} className="w-14 h-14 rounded-lg object-cover shrink-0" />
                                    <div className="min-w-0">
                                        <h4 className="font-semibold text-sm text-gray-700 truncate">{t.name}</h4>
                                        <p className="text-xs text-gray-400">{t.visits}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-gray-700 Montserrat text-lg flex items-center gap-2">
                                <FontAwesomeIcon icon={faNewspaper} color="#0B5FB3" /> Latest News & Updates
                            </h3>
                            <button className="text-teal-600 text-sm font-semibold hover:text-teal-400 cursor-pointer">See All &rarr;</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {news.map((n) => (
                                <div key={n.key} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                                    <div className="h-28 relative">
                                        <img src={n.img} alt={n.title} className="w-full h-full object-cover" />
                                        <span className="absolute top-2 left-2 bg-amber-100 text-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded-sm">{n.category}</span>
                                    </div>
                                    <div className="p-3">
                                        <p className="text-[11px] text-gray-400 mb-1 flex items-center gap-1">
                                            <FontAwesomeIcon icon={faClock} />
                                            {n.date}
                                        </p>
                                        <h4 className="text-sm font-semibold text-gray-700 leading-snug">{n.title}</h4>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ===================== SECTION 2: CATALOG ===================== */}
                <section className="w-11/12 mx-auto mt-14">
                    <div className="mb-6">
                        <h2 className="text-3xl font-bold text-gray-700 Montserrat">Destination Catalog</h2>
                        <p className="text-gray-400 mt-1">Pick your favorite destination and book tickets right from here.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
                        <div className="flex items-center gap-2 flex-wrap">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                                        activeCategory === cat
                                            ? "bg-blue-900 text-white border-blue-900"
                                            : "bg-white text-gray-500 border-gray-200 hover:border-blue-300"
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-500 outline-none focus:border-blue-400 bg-white cursor-pointer"
                            >
                                <option value="popular">Sort: Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                            <div className="relative flex-1 md:w-64">
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search destinations..."
                                    className="w-full border border-gray-200 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-400 bg-white"
                                />
                                <FontAwesomeIcon icon={faSearch} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 text-sm" />
                            </div>
                        </div>
                    </div>

                    {filteredDestinations.length === 0 ? (
                        <div className="text-center py-16 text-gray-400">No destinations found. Try a different keyword.</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {filteredDestinations.slice(0, visibleCount).map((d) => (
                                <div key={d.key} className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer">
                                    <div className="relative h-48 overflow-hidden">
                                        <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent"></div>
                                        {d.popular && (
                                            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-xs font-semibold text-gray-600 px-3 py-1 rounded-xl flex items-center gap-1">
                                                <FontAwesomeIcon icon={faFire} color="red" /> Popular
                                            </span>
                                        )}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleFavorite(d.key);
                                            }}
                                            className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                                        >
                                            <FontAwesomeIcon icon={faHeart} className={favorites.includes(d.key) ? "text-red-500 text-sm" : "text-gray-400 text-sm"} />
                                        </button>
                                        <span className="absolute bottom-3 left-3 bg-blue-900/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-md">{d.category}</span>
                                    </div>
                                    <div className="p-4">
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <h3 className="font-bold text-gray-700 Montserrat text-base leading-tight truncate">{d.name}</h3>
                                            <span className="flex items-center gap-1 text-sm font-semibold text-gray-600 shrink-0">
                                                <FontAwesomeIcon icon={faStar} color="#F0C118" />
                                                {d.rating}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 text-xs flex items-center gap-1 mb-3">
                                            <FontAwesomeIcon icon={faLocationDot} />
                                            {d.location}
                                        </p>
                                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                            <div>
                                                <span className="text-[10px] text-gray-400 block">Starting from</span>
                                                <span className="font-bold text-blue-900 Poppins">
                                                    {d.price === 0 ? "Free" : `Rp ${d.price.toLocaleString("id-ID")}`}
                                                </span>
                                            </div>
                                            <button className="bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold px-4 py-2 rounded-md flex items-center gap-2 transition-colors cursor-pointer">
                                                <FontAwesomeIcon icon={faTicket} /> Book Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {visibleCount < filteredDestinations.length && (
                        <div className="flex justify-center mt-10">
                            <button
                                onClick={() => setVisibleCount((v) => v + 4)}
                                className="border border-teal-600 text-teal-600 px-8 py-2 rounded-3xl font-bold hover:text-teal-400 hover:border-teal-400 cursor-pointer"
                            >
                                Load More
                            </button>
                        </div>
                    )}
                </section>

                {/* ===================== SECTION 3: TESTIMONIALS + CTA ===================== */}
                <section className="w-11/12 mx-auto mt-20">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-gray-700 Montserrat">What Travelers Say</h2>
                        <p className="text-gray-400 mt-2">Real stories from travelers who already explored Bali with us</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                        {testimonials.map((t) => (
                            <div key={t.key} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                                <FontAwesomeIcon icon={faQuoteLeft} className="text-sky-100 text-3xl mb-3" />
                                <p className="text-gray-500 text-sm mb-5 leading-relaxed">{t.quote}</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold Montserrat">{t.initial}</div>
                                    <div>
                                        <h5 className="font-semibold text-gray-700 text-sm">{t.name}</h5>
                                        <span className="text-xs text-gray-400">{t.trip}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-blue-900 rounded-3xl p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
                        <div className="absolute -top-10 -right-10 w-56 h-56 bg-sky-700/30 rounded-full blur-3xl"></div>
                        <div className="relative z-10 max-w-lg">
                            <h3 className="text-white text-2xl md:text-3xl font-bold Montserrat mb-2">Need Help Planning Your Trip?</h3>
                            <p className="text-sky-100">Our team is ready to help you build an itinerary and book tickets to your favorite destinations, hassle-free.</p>
                        </div>
                        <button className="relative z-10 bg-white text-blue-900 font-semibold px-6 py-3 rounded-md hover:bg-sky-100 transition-colors flex items-center gap-2 shrink-0 cursor-pointer">
                            <FontAwesomeIcon icon={faPhone} /> Contact Us
                        </button>
                    </div>
                </section>
            </MainLayout>
        </div>
    );
}