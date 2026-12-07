export const contactDetails = {
  brandName: "SARVAM Digitals",

  tagline: "Turning Ideas Into Digital Experiences.",

  phone: "+91 8120476080",

  whatsapp: "https://wa.me/918120476080",

  email: "sarvamdigitals1@gmail.com",

  instagram: "https://www.instagram.com/sarvam_digitals1/",

  location: "India",
};

export const openWhatsApp = (message = "Hi SARVAM Digitals! I want to discuss a website development project.") => {
  const url = `${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
};

export const servicesList = [
  "Website Design & Development",
  "E-Commerce Website",
  "Wedding & Invitation Websites",
  "Booking Management Systems",
  "Business & Portfolio Websites",
  "Custom Web Applications",
];