import { Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Service from "./pages/service";
import Destination from "./pages/destination";
import Booking from "./pages/booking";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/service" element={<Service />} />
      <Route path="/destination" element={<Destination/>}></Route>
      <Route path="/booking" element={<Booking/>}></Route>
    </Routes>
  );
}