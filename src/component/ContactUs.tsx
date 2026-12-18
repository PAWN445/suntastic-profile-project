import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight, Send } from 'lucide-react';
import contactbg from "../assets/contactbg.jpg";
import customerservice from "../assets/customer_service_management.jpg";
import Footer from './Footer';

const MESSENGER_URL = "https://m.me/SuntasticsolarCo/";

const emptyForm = {
  fullName: '',
  email: '',
  phone: '',
  monthlyBill: '',
  address: '',
  subject: '',
  message: '',
  agreeToTerm: false,
};

const contacts = [
  { icon: Phone, label: "Mobile", value: "0969 018 6025", href: "tel:+639690186025" },
  { icon: Phone, label: "Landline", value: "(02) 8641 6976", href: "tel:+63286416976" },
  { icon: Mail, label: "Email", value: "suntasticsolarcorporation@gmail.com", href: "mailto:suntasticsolarcorporation@gmail.com" },
  { icon: MessageCircle, label: "Messenger", value: "Chat with us", href: MESSENGER_URL },
];

const fields = [
  { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "Juan Dela Cruz" },
  { name: "email", label: "Email Address", type: "email", required: true, placeholder: "juan@example.com" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "09XX XXX XXXX" },
  { name: "monthlyBill", label: "Avg. Monthly Bill (₱)", type: "text", required: false, placeholder: "e.g. 10,000" },
  { name: "address", label: "Property Address", type: "text", required: false, placeholder: "City / Province" },
  { name: "subject", label: "Subject", type: "text", required: false, placeholder: "Residential / Commercial Inquiry" },
] as const;

const inputStyle =
  "w-full border-b border-neutral-300 bg-transparent py-2.5 text-sm text-[#1A1A1A] placeholder-neutral-400 outline-none transition focus:border-[#1A1A1A]";

function ContactUs() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.agreeToTerm) {
      alert('Please agree to the terms first.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: formData.subject || 'New inquiry from Suntastic website',
          from_name: 'Suntastic Website',
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          average_monthly_bill: formData.monthlyBill,
          address: formData.address,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData(emptyForm);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-[#F9F9F7] text-[#1A1A1A] selection:bg-[#1A1A1A] selection:text-[#F9F9F7]">
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[55vh] w-full flex-col justify-end overflow-hidden bg-[#1A1A1A] px-6 pb-16 pt-32 md:px-12 lg:px-20">
        <img
          className="absolute inset-0 h-full w-full object-cover opacity-45"
          src={contactbg}
          alt="Contact Suntastic Solar Corp"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-amber-400">
            Free Ocular Site Visit
          </p>
          <h1 className="max-w-3xl text-4xl font-light leading-tight tracking-tight text-white md:text-6xl">
            Let&apos;s talk <span className="italic text-emerald-400">solar.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-white/80 md:text-base">
            Have questions or planning to switch to solar energy? Get in touch with us for a
            professional assessment. Our team is ready to assist you every step of the way.
          </p>
        </div>
      </section>

      {/* 2. MINIMALIST CONTACT STRIP */}
      <section className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex flex-col justify-between px-6 py-8 transition hover:bg-[#F9F9F7] md:px-8"
            >
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-emerald-700" />
                <ArrowUpRight className="h-4 w-4 text-neutral-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1A1A1A]" />
              </div>
              <div className="mt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  {label}
                </p>
                <p className="mt-1 break-all text-sm font-medium text-[#1A1A1A]">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. FORM & OFFICE DETAILS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">
              Send a Message
            </p>
            <h2 className="mt-3 text-3xl font-light tracking-tight text-[#1A1A1A] md:text-4xl">
              Request a free assessment
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-600">
              Fill out the form below, and our team will get in touch with you as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {fields.map((field) => (
                <label key={field.name} className="flex flex-col">
                  <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-500">
                    {field.label} {field.required && <span className="text-amber-600">*</span>}
                  </span>
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.required}
                    placeholder={field.placeholder}
                    className={inputStyle}
                  />
                </label>
              ))}

              <label className="flex flex-col sm:col-span-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-neutral-500">
                  Message <span className="text-amber-600">*</span>
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Tell us about your roof type, location, or solar goals..."
                  className={`${inputStyle} resize-none`}
                />
              </label>

              <label className="flex items-start gap-3 text-xs leading-relaxed text-neutral-600 sm:col-span-2">
                <input
                  type="checkbox"
                  name="agreeToTerm"
                  checked={formData.agreeToTerm}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 accent-[#1A1A1A]"
                />
                <span>
                  By clicking &apos;Submit&apos; below, you confirm that you have read and understand
                  this form and agree to the collection, use, and storage of your personal
                  information.
                </span>
              </label>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-8 py-3.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {status === 'sending' ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </div>

              {status === 'success' && (
                <p
                  role="status"
                  className="border-l-2 border-emerald-600 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-800 sm:col-span-2"
                >
                  Thank you! We have received your message and will contact you as soon as possible.
                </p>
              )}
              {status === 'error' && (
                <p
                  role="alert"
                  className="border-l-2 border-red-600 bg-red-50/70 px-4 py-3 text-sm text-red-700 sm:col-span-2"
                >
                  An error occurred. Please try again or call us at (02) 8641 6976.
                </p>
              )}
            </form>
          </div>

          {/* Right: Visit Us Card */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-neutral-200">
              <img
                className="h-full w-full object-cover"
                src={customerservice}
                alt="Customer service ng Suntastic Solar Corporation"
              />
            </div>

            <div className="border-t border-[#E5E7EB] pt-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-600">
                Visit Us
              </p>
              <h3 className="mt-2 text-2xl font-light text-[#1A1A1A]">
                Suntastic Solar Corporation
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                We&apos;d love to hear from you! Visit our office and let our team help you find the
                right solar energy solution for your needs.
              </p>

              <div className="mt-6 space-y-3 text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <span>1053 Zapote Rd, Caloocan City, Philippines</span>
                </div>
                <p className="pl-7 text-neutral-500">Mon &ndash; Sun: 8:00 AM &ndash; 5:00 PM</p>
                <p className="pl-7 text-neutral-500">Phone: (02) 8641 6976 / 0969 018 6025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MAP SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12 lg:px-20">
        <div className="h-80 w-full overflow-hidden rounded-lg border border-[#E5E7EB] md:h-420px">
          <iframe
            title="Suntastic Solar Corp Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.2634143811165!2d121.05097087587573!3d14.754183973296154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b1e3152cbbe9%3A0xe4712ce57ca5663f!2sSuntastic%20Solar%20Corporation!5e0!3m2!1sen!2sph!4v1795570366507!5m2!1sen!2sph"
            className="h-full w-full border-0 grayscale transition duration-500 hover:grayscale-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactUs;