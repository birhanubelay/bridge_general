"use client";
import React, { useState, useRef } from "react";
import { MdLocationOn, MdPhone, MdEmail, MdCheckCircle, MdClose } from "react-icons/md";
import type { Dictionary } from "@/i18n/dictionaries";

const phoneNumbers = ["+251 914 561 658", "+251 908 400 022", "+251 932 349 950", "+251 977 492 410"];

const inputClass =
  "w-full border-b-2 border-gray-200 py-4 text-lg text-gray-700 focus:outline-none focus:border-orange-500 transition-all bg-transparent";

const ContactSection = ({ dict }: { dict: Dictionary["contact"] }) => {
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSubmitting(true);

    try {
      // Loaded only when the form is sent, so it is not part of the first page load.
      const { default: emailjs } = await import("@emailjs/browser");
      const response = await emailjs.sendForm(
        "service_tjqddf7",    
        "template_kikjl0m",   
        formRef.current,
        "NJ3B3-aX-peKMs-tL"    
      );

      if (response.status === 200) {
        setShowPopup(true); 
        setForm({ name: "", email: "", phone: "", message: "" });
      }
    } catch (error) {
      console.error("Email Error:", error);
      alert(dict.error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="relative py-16 md:py-28 px-4 bg-white max-w-[1600px] mx-auto overflow-hidden transition-all">
      
      <div className="text-center mb-16 md:mb-24 px-6">
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-[#1E2B3E] tracking-tight">
          {dict.titleStart}
          <span className="text-orange-500">{dict.titleHighlight}</span>
          {dict.titleEnd}
        </h2>
        <div className="h-1.5 w-24 bg-orange-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-500 mt-6 text-lg sm:text-2xl font-light">{dict.subtitle}</p>
      </div>

      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-10 px-4 md:px-10 lg:px-20">
        
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="flex-1 flex items-center p-6 md:p-8 bg-[#fafbfc] rounded-2xl shadow-lg border border-gray-100 hover:border-orange-500/30 transition-all">
            <div className="bg-[#1E2B3E] p-4 rounded-xl mr-6 shadow-md">
              <MdLocationOn className="text-orange-500 text-3xl" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-[#1E2B3E] text-xl md:text-2xl mb-1">{dict.location}</h3>
              <p className="text-gray-600 text-base md:text-lg">{dict.locationValue}</p>
            </div>
          </div>

          <div className="flex-1 flex items-center p-6 md:p-8 bg-[#fafbfc] rounded-2xl shadow-lg border border-gray-100 hover:border-orange-500/30 transition-all">
            <div className="bg-[#1E2B3E] p-4 rounded-xl mr-6 shadow-md">
              <MdPhone className="text-orange-500 text-3xl" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-[#1E2B3E] text-xl md:text-2xl mb-2">{dict.phone}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-base md:text-lg text-gray-700 font-medium">
                {phoneNumbers.map((number) => (
                  <a key={number} href={`tel:${number.replace(/\s/g, "")}`} className="hover:text-orange-500 transition-colors">
                    {number}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 flex items-center p-6 md:p-8 bg-[#fafbfc] rounded-2xl shadow-lg border border-gray-100 hover:border-orange-500/30 transition-all">
            <div className="bg-[#1E2B3E] p-4 rounded-xl mr-6 shadow-md">
              <MdEmail className="text-orange-500 text-3xl" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-bold text-[#1E2B3E] text-xl md:text-2xl mb-1">{dict.email}</h3>
              <a href="mailto:bridgecmt2017@gmail.com" className="text-gray-600 text-base md:text-lg hover:text-orange-500 transition-colors underline decoration-orange-500/20">
                bridgecmt2017@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex">
          <form 
            ref={formRef} 
            onSubmit={handleSubmit} 
            className="w-full bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="sr-only">{dict.name}</label>
                  <input id="contact-name" type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} placeholder={dict.name} className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">{dict.yourEmail}</label>
                  <input id="contact-email" type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} placeholder={dict.yourEmail} className={inputClass} required />
                </div>
              </div>
              <label htmlFor="contact-phone" className="sr-only">{dict.phoneNumber}</label>
              <input id="contact-phone" type="tel" name="phone" autoComplete="tel" value={form.phone} onChange={handleChange} placeholder={dict.phoneNumber} className={inputClass} />
              <label htmlFor="contact-message" className="sr-only">{dict.message}</label>
              <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder={dict.message} rows={6} className={`${inputClass} resize-none`} required />
            </div>
            <button type="submit" disabled={isSubmitting} className="mt-10 w-full bg-[#1E2B3E] hover:bg-orange-500 text-white font-bold py-5 rounded-2xl shadow-lg transition-all transform active:scale-[0.98] uppercase tracking-widest text-lg disabled:bg-gray-400">
              {isSubmitting ? dict.sending : dict.send}
            </button>
          </form>
        </div>
      </div>

      {showPopup && (
        <div role="dialog" aria-modal="true" aria-labelledby="contact-success-title" className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-[#1E2B3E]/60 backdrop-blur-sm transition-all animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] p-10 max-w-md w-full text-center shadow-2xl relative border-t-8 border-orange-500">
            <button onClick={() => setShowPopup(false)} aria-label={dict.closeLabel} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
              <MdClose size={28} />
            </button>
            <div className="mb-6 flex justify-center">
              <MdCheckCircle className="text-green-500 text-8xl animate-bounce motion-reduce:animate-none" aria-hidden="true" />
            </div>
            <h3 id="contact-success-title" className="text-3xl font-bold text-[#1E2B3E] mb-2">{dict.successTitle}</h3>
            <p className="text-gray-600 text-lg mb-8 font-light">
              {dict.successText}
            </p>
            <button onClick={() => setShowPopup(false)} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg transition-all uppercase tracking-widest">
              {dict.close}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;