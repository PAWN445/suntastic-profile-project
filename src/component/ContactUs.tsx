import { useState, type ChangeEvent, type FormEvent } from 'react'
import contactbg from "../assets/contactbg.jpg"
import customerservice from "../assets/customer_service_management.jpg"
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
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
    { icon: Phone, label: "Tawagan kami", value: "0969 018 6025", href: "tel:+639690186025" },
    { icon: Phone, label: "Landline", value: "(02) 8641 6976", href: "tel:+63286416976" },
    { icon: Mail, label: "Email", value: "suntasticsolarcorporation@gmail.com", href: "mailto:suntasticsolarcorporation@gmail.com" },
    { icon: MessageCircle, label: "Messenger", value: "I-chat kami", href: MESSENGER_URL },
];

const fields = [
    { name: "fullName", label: "Full Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", type: "tel", required: true },
    { name: "monthlyBill", label: "Average Monthly Bill (₱)", type: "text", required: false },
    { name: "address", label: "Address", type: "text", required: false },
    { name: "subject", label: "Subject", type: "text", required: false },
] as const;

const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-green-50 px-4 py-3 outline-none transition focus:border-green-600 focus:bg-white focus:ring-4 focus:ring-green-100";

function ContactUs() {
    const [formData, setFormData] = useState(emptyForm);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({
            ...prev, [name]: type === 'checkbox' ? checked : value,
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
        <>
            {/* Hero */}
            <div className="relative w-full overflow-hidden">
                <img className="absolute inset-0 h-full w-full object-cover" src={contactbg} alt="" />
                <div className="absolute inset-0 bg-linear-to-br from-green-950/90 via-green-900/70 to-black/40" />
                <div className="relative z-10 flex min-h-120 flex-col items-center justify-center px-4 pt-20 pb-28 text-center">
                    <span className="mb-4 rounded-full bg-white px-4 py-1 text-sm font-bold text-green-800">FREE Ocular Site Visit</span>
                    <h1 className="mb-4 text-4xl font-black text-white md:text-6xl">Let's Talk <span className="text-green-400">Solar</span></h1>
                    <p className="max-w-xl text-base text-white/90 md:text-xl">Have questions or planning to switch to solar energy? Get in touch with us for a professional assessment. Our team is ready to assist you every step of the way.
                    </p>
                </div>
            </div>

            <div className="bg-green-50 px-4 pb-12">
                {/* Contact cards na nakapatong sa hero */}
                <div className="relative z-10 mx-auto -mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {contacts.map(({ icon: Icon, label, value, href }) => (
                        <a
                            key={label}
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                            className="group rounded-2xl bg-white p-5 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                        >
                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                <Icon size={22} />
                            </div>
                            <p className="text-sm text-gray-500">{label}</p>
                            <p className="font-bold wrap-anywhere text-gray-900">{value}</p>
                        </a>
                    ))}
                </div>

                <div className="mx-auto mt-12 grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-5">
                    {/* Larawan at address */}
                    <div className="relative min-h-80 lg:col-span-2">
                        <img className="absolute inset-0 h-full w-full object-cover" src={customerservice} alt="Customer service ng Suntastic" />
                        <div className="absolute inset-0 bg-linear-to-t from-green-950/95 via-green-950/30 to-transparent" />
                        <div className="absolute bottom-0 p-8 text-white">
                            <h2 className="mb-3 text-3xl font-black">Visit Us</h2>
                            <h3 className="mb-1 text-lg font-semibold">Suntastic Solar Corporation</h3>
                            <h4 className="mb-6 text-sm text-white/90">We'd love to hear from you! Visit our office and let our team help you find the right solar energy solution for your needs.</h4>
                            <p className="mb-1 text-sm text-white/90">Mon - Sat: 8:00 AM - 5:00 PM</p>
                            <p className="mb-1 text-sm text-white/90">Sun: Closed</p>
                            <p className="mb-1 text-sm text-white/90">Phone: (02) 8641 6976</p>
                            <p className="mb-1 text-sm text-white/90">Mobile: 0969 018 6025</p>
                            <p className="mb-1 text-sm text-white/90">Email: suntasticsolarcorporation@gmail.com</p>
                            <p className="flex gap-2">
                                <MapPin className="shrink-0 text-green-400" />
                                <span>1053 Zapote Rd, Caloocan City, Philippines</span>
                            </p>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="grid gap-4 p-6 sm:grid-cols-2 md:p-10 lg:col-span-3">
                        <div className="sm:col-span-2">
                            <h2 className="text-3xl font-black text-gray-900">Send us a <span className="text-green-700">Message</span></h2>
                            <p className="text-gray-500">Fill out the form below, and our team will get in touch with you as soon as possible. We're here to assist you with your solar energy needs.</p>
                        </div>

                        {fields.map((field) => (
                            <label key={field.name} className="flex flex-col gap-1 text-sm font-semibold text-gray-700">
                                {field.label}
                                <input
                                    type={field.type}
                                    name={field.name}
                                    value={formData[field.name]}
                                    onChange={handleChange}
                                    required={field.required}
                                    className={`${inputStyle} text-base font-normal`}
                                />
                            </label>
                        ))}

                        <label className="flex flex-col gap-1 text-sm font-semibold text-gray-700 sm:col-span-2">
                            Message
                            <textarea name="message" value={formData.message} onChange={handleChange}
                                rows={5} required
                                className={`${inputStyle} resize-none text-base font-normal`} />
                        </label>

                        <label className="flex items-start gap-2 text-sm text-gray-600 sm:col-span-2">
                            <input type="checkbox" name="agreeToTerm" checked={formData.agreeToTerm}
                                onChange={handleChange} className="mt-1 accent-green-700" />
                            <span>
                                By clicking 'Submit' below, you confirm that you have read and understand
                                this form and agree to the collection, use, and storage of your personal information.
                            </span>
                        </label>

                        <button type="submit" disabled={status === 'sending'}
                            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 py-3 font-bold text-white transition hover:bg-green-800 disabled:opacity-50 sm:col-span-2">
                            <Send size={18} />
                            {status === 'sending' ? 'Sending...' : 'Submit'}
                        </button>

                        {status === 'success' && (
                            <p role="status" className="rounded-xl bg-green-50 p-3 text-green-700 sm:col-span-2">Thank you! We have received your message and will contact you as soon as possible.</p>
                        )}
                        {status === 'error' && (
                            <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-600 sm:col-span-2">An error occurred. Please try again or call us at (02) 8641 6976.</p>
                        )}
                    </form>
                </div>

                {/* Mapa */}
                <div className="mx-auto mt-12 h-72 max-w-6xl overflow-hidden rounded-3xl shadow-xl md:h-96">
                    <iframe
                        title="Suntastic Solar Corp Location"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3858.2634143811165!2d121.05097087587573!3d14.754183973296154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3397b1e3152cbbe9%3A0xe4712ce57ca5663f!2sSuntastic%20Solar%20Corporation!5e0!3m2!1sen!2sph!4v1795570366507!5m2!1sen!2sph"
                        className="h-full w-full border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
            <Footer />
        </>
    );
}

export default ContactUs