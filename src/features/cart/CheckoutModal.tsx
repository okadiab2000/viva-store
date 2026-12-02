import { useState } from "react";
import {
  Lock,
  CreditCard,
  X,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  User,
  Globe,
  Hash,
} from "lucide-react";

type CheckoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onSuccess: () => void;
};

const countries = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "EG", name: "Egypt" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates" },
];

export default function CheckoutModal({
  isOpen,
  onClose,
  totalAmount,
  onSuccess,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("United States");
  const [zipCode, setZipCode] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const getCardType = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    if (/^4/.test(cleaned)) return "Visa";
    if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return "Mastercard";
    if (/^3[47]/.test(cleaned)) return "American Express";
    if (/^6/.test(cleaned)) return "Discover";
    return "";
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 16) {
      const formatted = value.replace(/(\d{4})(?=\d)/g, "$1 ");
      setCardNumber(formatted);
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= 4) {
      const formatted = value.replace(/(\d{2})(?=\d)/g, "$1/");
      setExpiry(formatted);
    }
  };

  const cardType = getCardType(cardNumber);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onSuccess();
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in overflow-y-auto py-10">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative border border-gray-100 my-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 h-8 w-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition cursor-pointer"
        >
          <X className="text-sm" />
        </button>

        {isSuccess ? (
          <div className="text-center py-12 space-y-4">
            <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
              <CheckCircle2 />
            </div>
            <h3 className="text-xl font-bold text-[#0b3d2e]">
              Payment Successful!
            </h3>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              Thank you, {fullName}. Your order has been placed successfully and
              is on its way to {city}, {country}.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-10 w-10 rounded-xl bg-[#0b3d2e]/10 text-[#0b3d2e] flex items-center justify-center text-lg">
                <CreditCard />
              </div>
              <div>
                <h2 className="text-lg font-black text-[#0b3d2e]">
                  Secure Checkout
                </h2>
                <p className="text-xs text-gray-400">
                  Total Amount:{" "}
                  <span className="font-bold text-[#0b3d2e]">
                    ${totalAmount.toFixed(2)}
                  </span>
                </p>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              {/* قسم بيانات الشحن والتواصل */}
              <div className="space-y-3 pb-4 border-b border-gray-100">
                <h3 className="text-xs font-black text-[#0b3d2e] uppercase tracking-wider">
                  1. Shipping & Contact Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Full Name
                    </label>
                    <div className="relative flex items-center">
                      <User className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Phone Number
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e] font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Email Address
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                    <input
                      type="email"
                      required
                      placeholder="example@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Street Address
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                    <input
                      type="text"
                      required
                      placeholder="123 Main Street, Suite 100"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      City
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="New York"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e]"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Country
                    </label>
                    <div className="relative flex items-center">
                      <Globe className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e] bg-white appearance-none cursor-pointer"
                      >
                        {countries.map((c) => (
                          <option key={c.code} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      ZIP / Postal Code
                    </label>
                    <div className="relative flex items-center">
                      <Hash className="absolute left-3 text-gray-400 text-xs pointer-events-none" />
                      <input
                        type="text"
                        required
                        maxLength={10}
                        placeholder="10001"
                        value={zipCode}
                        onChange={(e) =>
                          setZipCode(e.target.value.replace(/\D/g, ""))
                        }
                        className="w-full rounded-xl border border-gray-200 py-2.5 pr-3 pl-9 text-xs outline-none focus:border-[#0b3d2e] font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* قسم بيانات الدفع بالبطاقة */}
              <div className="space-y-3 pt-1">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-[#0b3d2e] uppercase tracking-wider">
                    2. Payment Details
                  </h3>
                  {cardType && (
                    <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md uppercase">
                      {cardType}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-gray-500 uppercase">
                    Card Number
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      required
                      placeholder="4532 0000 0000 8932"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      className="w-full rounded-xl border border-gray-200 py-2.5 pl-3 pr-9 text-xs outline-none focus:border-[#0b3d2e] font-mono tracking-wider"
                    />
                    <CreditCard className="absolute right-3 text-gray-400 text-sm pointer-events-none" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Expires (MM/YY)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      placeholder="12/28"
                      value={expiry}
                      onChange={handleExpiryChange}
                      className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e] font-mono text-center"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      CVV
                    </label>
                    <input
                      type="password"
                      required
                      maxLength={4}
                      placeholder="•••"
                      value={cvv}
                      onChange={(e) =>
                        setCvv(e.target.value.replace(/\D/g, ""))
                      }
                      className="rounded-xl border border-gray-200 p-2.5 text-xs outline-none focus:border-[#0b3d2e] font-mono text-center"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#0b3d2e] py-3.5 text-center font-bold text-white shadow-lg transition hover:bg-[#0f523d] disabled:opacity-50 cursor-pointer text-xs"
              >
                <Lock className="text-xs" />
                <span>
                  {loading
                    ? "Processing Order..."
                    : `Pay $${totalAmount.toFixed(2)}`}
                </span>
              </button>
            </form>

            <div className="mt-3 text-center">
              <span className="text-[10px] text-gray-400 flex items-center justify-center gap-1">
                <Lock className="text-emerald-600" /> 256-Bit SSL Encrypted
                Sandbox Checkout
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
