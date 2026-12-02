import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // محاكاة إرسال الرسالة
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // إخفاء رسالة النجاح بعد 4 ثوانٍ
      setTimeout(() => setSuccess(false), 4000);
    }, 1000);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Get in Touch
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Contact Us
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">
          Have a question about your order, products, or partnership? We'd love
          to hear from you. Send us a message and we'll respond as soon as
          possible.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center text-lg shrink-0">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">Our Location</h3>
              <p className="text-xs text-gray-500 mt-1">Ismailia, Egypt</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center text-lg shrink-0">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">Email Us</h3>
              <p className="text-xs text-gray-500 mt-1">support@viva.com</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center text-lg shrink-0">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="font-bold text-gray-800 text-sm">Call Us</h3>
              <p className="text-xs text-gray-500 mt-1">+20 123 456 7890</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-6">
            Send Us a Message
          </h2>

          {success && (
            <div className="mb-6 p-3 rounded-xl bg-green-50 text-green-700 text-xs font-bold text-center">
              Your message has been sent successfully! We will get back to you
              soon.
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase">
                Your Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase">
                Your Email
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase">
                Subject
              </label>
              <input
                type="text"
                placeholder="How can we help you?"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
                className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
                className="rounded-xl border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0b3d2e]"
              />
            </div>

            <div className="sm:col-span-2 mt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] py-4 text-center font-bold text-white shadow-lg transition hover:bg-[#0f523d] disabled:opacity-50 cursor-pointer"
              >
                <FaPaperPlane className="text-xs" />
                <span>{loading ? "Sending..." : "Send Message"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
