"use client";


import { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Accordian = () => {
  const [showModal, setShowModal] = useState(null);

  const faqs = [
    {
      question: "Do plumbers deal with heating?",
      answer:
        "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
    },
    {
      question: "Do you charge a call out fee?",
      answer:
        "Plumber charges depend on the type of work, location, and materials needed.",
    },
    {
      question: "How quickly can your company send out an engineer?",
      answer:
        "Yes, experienced plumbers can install, repair, or renovate bathrooms.",
    },
    {
      question: "What should I do if I get a water leak?",
      answer: "Many plumbers offer 24/7 emergency services for urgent situations.",
    },
    
  ];

  const handleAccordian = (index) => {
    setShowModal(showModal === index ? null : index);
  };

  return (
    <div className="bg-white my-12 p-8 md:px-[120px] rounded mx-auto max-w-6xl">
      <h2 className="text-[18px] md:text-4xl text-center mb-16 font-bold text-[#1B1743]">
        Frequently Asked Questions
      </h2>

       {faqs.map((faq, index) => (
        <div key={index} className="mb-5">
          {/* Question + Icon */}
          <button
            onClick={() =>handleAccordian(index)}
            className="flex items-center justify-between w-full text-left cursor-pointer"
          >
            <span className="text-[#1B1743] text-[15px] md:text-2xl font-semibold leading-[1.4] flex-1">
              {faq.question}
            </span>
            {showModal === index ? (
              <IoIosArrowUp className="text-2xl md:text-3xl md:ml-4 ml-2 flex-shrink-0" />
            ) : (
              <IoIosArrowDown className="text-2xl md:text-3xl md:ml-4 ml-2 flex-shrink-0" />
            )}
          </button>

          {/* Answer */}
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              showModal === index ? "max-h-96 mt-3" : "max-h-0"
            }`}
          >
            <p className="text-[#2A2F32] text-base md:text-[18px] leading-relaxed">
              {faq.answer}
            </p>
          </div>

          {/* Underline, hide for last item */}
          {index !== faqs.length - 1 && (
            <hr className="mt-3 border-t border-[#c0c0c0]" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordian;
