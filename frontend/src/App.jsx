
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import GenerateToken from "./pages/GenerateToken";
import TrackToken from "./pages/TrackToken";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import PublicDisplayBoard from "./pages/PublicDisplayBoard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate-token" element={<GenerateToken />} />
        <Route path="/track-token" element={<TrackToken />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/display-board" element={<PublicDisplayBoard />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
