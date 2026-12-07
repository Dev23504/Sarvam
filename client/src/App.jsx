import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import GetQuote from "./pages/GetQuote";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/get-quote" element={<GetQuote />} />
      </Route>

      <Route
        path="*"
        element={
          <div className="flex min-h-screen items-center justify-center bg-[#fbfaff] px-6 text-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-600">
                Error 404
              </p>
              <h1 className="mt-4 text-4xl font-bold text-[#17152b]">
                Page not found
              </h1>
              <p className="mt-3 text-gray-500">
                The page you are looking for doesn't exist.
              </p>
              <a
                href="/"
                className="mt-7 inline-flex rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Back to Home
              </a>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default App;