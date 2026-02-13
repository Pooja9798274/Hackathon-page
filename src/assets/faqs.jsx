import { useState } from "react";
import faqBg from "../assets/faqs.jpeg";

export default function FAQ() {

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is Code of Clues Hackathon?",
      answer:
        "Code of Clues is a detective-themed hackathon where participants solve real-world problems using technology and innovation."
    },
    {
      question: "Who can participate?",
      answer:
        "Students, developers, designers, and innovators from all backgrounds are welcome to participate."
    },
    {
      question: "Can beginners participate?",
      answer:
        "Yes. We encourage beginners. Curiosity and willingness to learn matter more than experience."
    },
    {
      question: "Do I need a team?",
      answer:
        "You can join solo or with a team. Team formation support will be provided."
    },
    {
      question: "What perks will I get?",
      answer:
        "Prizes, certificates, networking opportunities, internship chances, and mentorship."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="min-h-screen text-white px-6 py-24 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${faqBg})` }}
    >

      {/* DARK DETECTIVE OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto">

        {/* TITLE */}
        <h2 className="text-center text-4xl md:text-5xl font-bold text-[#e7d7a8]  mb-16">
         Most Frequent Case Queries
        </h2>

        {/* FAQ LIST */}
        <div className="space-y-6">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-xl border border-yellow-500/30 rounded-2xl overflow-hidden transition"
            >

              {/* QUESTION */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-6 flex justify-between items-center hover:bg-slate-800/40 transition"
              >
                <span className="text-lg font-medium text-slate-100">
                  {faq.question}
                </span>

                <span className="text-red-400 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {/* ANSWER */}
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">
                  {faq.answer}
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
