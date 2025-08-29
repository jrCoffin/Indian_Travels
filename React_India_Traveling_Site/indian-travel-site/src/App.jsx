import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Goa from "./pages/Goa";
import GoaBooking from "./pages/GoaBooking";
import Kailash from "./pages/Kailash";
import Kedarnath from "./pages/Kedarnath";
import KedarnathBooking from "./pages/KedarnathBooking";
import KailashBooking from "./pages/KailashBooking";
import ContactUs from "./pages/ContactUs"


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/goa" element={ <Goa />} />
        <Route path="/goa/booking" element={ <GoaBooking />} />
        <Route path="/kedarnath" element={<Kedarnath />} />
        <Route path="/kedarnath/booking" element={<KedarnathBooking />} />
        <Route path="/mountkailash/booking" element={<KailashBooking />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/mountkailash" element={<Kailash />} />

        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
