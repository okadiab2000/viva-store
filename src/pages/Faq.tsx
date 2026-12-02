import { useState } from "react";
import { FaChevronDown, FaQuestionCircle } from "react-icons/fa";

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: "How do I track my order?",
    answer:
      "Once your order is shipped, you will receive an email confirmation containing your tracking number and a link to track your package in real-time.",
  },
  {
    question: "What are the available payment methods?",
    answer:
      "We accept major credit cards (Visa, MasterCard, American Express), PayPal, and Cash on Delivery (COD) depending on your region.",
  },
  {
    question: "What is your return and refund policy?",
    answer:
      "We offer a 14-day return policy for unused and undamaged items in their original packaging. Once we receive and inspect the item, your refund will be processed within 3-5 business days.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping typically takes 3-5 business days, while Express shipping takes 1-2 business days depending on your delivery location.",
  },
  {
    question: "Can I cancel or modify my order after placing it?",
    answer:
      "You can cancel or modify your order within 2 hours of placing it by contacting our support team. Once the order enters the fulfillment process, changes can no longer be made.",
  },
  {
    question: "How can I become a supplier on ViVA?",
    answer:
      "If you are a merchant or supplier looking to sell your products on ViVA, you can register through our Account page by selecting 'Supplier Account' and filling out your business details.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // جعل أول سؤال مفتوحاً افتراضياً

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <span className="inline-block rounded-lg bg-[#0b3d2e]/10 px-3 py-1 text-xs font-semibold text-[#0b3d2e] mb-2 uppercase tracking-widest">
          Help & Support
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-[#0b3d2e]">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-500 text-sm mt-2 max-w-lg mx-auto">
          Got questions? We've got answers. Find everything you need to know
          about shopping, shipping, and returns with Viva.
        </p>
      </div>

      {/* FAQ Accordion List */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`border border-gray-100 rounded-2xl overflow-hidden transition-all duration-200 ${
                isOpen
                  ? "bg-gray-50/50 border-[#0b3d2e]/30"
                  : "bg-white hover:bg-gray-50/30"
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-800 text-sm md:text-base transition"
              >
                <span className="flex items-center gap-3">
                  <FaQuestionCircle className="text-[#0b3d2e] shrink-0 text-base" />
                  {faq.question}
                </span>
                <FaChevronDown
                  className={`text-xs text-gray-500 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-[#0b3d2e]" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-0 text-gray-600 text-xs md:text-sm leading-relaxed border-t border-gray-100/60 mt-1 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Still have questions footer */}
      <div className="mt-10 text-center bg-[#f7f6f3] rounded-2xl p-6 border border-gray-200">
        <h3 className="font-bold text-[#0b3d2e] text-sm mb-1">
          Still have questions?
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          Can't find the answer you're looking for? Please reach out to our
          friendly support team.
        </p>
        <a
          href="mailto:support@viva.com"
          className="inline-block bg-[#0b3d2e] text-white font-bold text-xs px-6 py-3 rounded-xl transition hover:bg-[#0f523d] shadow-sm"
        >
          Contact Support
        </a>
      </div>
    </main>
  );
}
