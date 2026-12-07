import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import ScrollToTop from "../components/ScrollToTop";

function MainLayout() {
  return (
    <>
      <ScrollToTop />

      <div className="min-h-screen overflow-hidden bg-[#fbfaff]">
        <Navbar />

        <main>
          <Outlet />
        </main>

        <Footer />

        <WhatsAppButton />
      </div>
    </>
  );
}

export default MainLayout;