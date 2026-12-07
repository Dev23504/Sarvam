import { MessageCircle } from "lucide-react";
import { contactDetails } from "../data/contact";

function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi SARVAM Digitals! I want to discuss a website development project."
  );

  return (
    <a
      href={`${contactDetails.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SARVAM Digitals on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#20bd5a]"
    >
      <MessageCircle size={27} strokeWidth={2.2} />

      <span className="pointer-events-none absolute right-[68px] whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-gray-800 opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}

export default WhatsAppButton;