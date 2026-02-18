import { useState } from "react";
import emailjs from '@emailjs/browser'; // Import library EmailJS

const contactMethods = [
    {
        id: 1,
        type: "Email",
        details: [
            // Perbaikan typo: gamil.com -> gmail.com
            { name: "Personal Email", value: "ospaldoalpaginselkoginting@gmail.com", icon: "bx-envelope", color: "#0d6efd" },
        ],
        icon: "bx-mail-send",
        color: "#0d6efd"
    },
    {
        id: 2,
        type: "Social Media",
        details: [
            { name: "Instagram", value: "https://www.instagram.com/selkogintingm", icon: "bxl-instagram", color: "#E34F26" },
            { name: "GitHub", value: "github.com/selko12345", icon: "bxl-github", color: "#3776AB" },
            { name: "GitHub", value: "github.com/selko123", icon: "bxl-github", color: "#3776AB" }
        ],
        icon: "bx-share-alt",
        color: "#fd7e14"
    },
    {
        id: 3,
        type: "Phone",
        details: [
            { name: "Mobile", value: "082363989013", icon: "bx-phone", color: "#198754" },
            { name: "WhatsApp", value: "082363989013", icon: "bxl-whatsapp", color: "#25D366" }
        ],
        icon: "bx-phone-call",
        color: "#6610f2"
    }
];

const Contact = () => {
    const [activeTab, setActiveTab] = useState('form');
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSending, setIsSending] = useState(false); // State untuk loading
    const [hoveredMethod, setHoveredMethod] = useState(null);

    const getColorClasses = (color) => {
        const colorMap = {
            '#0d6efd': { bg: 'bg-blue-500', text: 'text-blue-500', bgLight: 'bg-blue-50', border: 'border-blue-500', hover: 'hover:bg-blue-600' },
            '#198754': { bg: 'bg-green-500', text: 'text-green-500', bgLight: 'bg-green-50', border: 'border-green-500', hover: 'hover:bg-green-600' },
            '#fd7e14': { bg: 'bg-orange-500', text: 'text-orange-500', bgLight: 'bg-orange-50', border: 'border-orange-500', hover: 'hover:bg-orange-600' },
            '#6610f2': { bg: 'bg-purple-500', text: 'text-purple-500', bgLight: 'bg-purple-50', border: 'border-purple-500', hover: 'hover:bg-purple-600' },
            '#dc3545': { bg: 'bg-red-500', text: 'text-red-500', bgLight: 'bg-red-50', border: 'border-red-500', hover: 'hover:bg-red-600' },
            '#20c997': { bg: 'bg-teal-500', text: 'text-teal-500', bgLight: 'bg-teal-50', border: 'border-teal-500', hover: 'hover:bg-teal-600' }
        };
        return colorMap[color] || colorMap['#0d6efd'];
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSending(true);


        const serviceID = 'service_d4ic9yf';
        const templateID = 'template_sfz3xyn';
        const publicKey = 'X_CLmt647YHIZg5yq';

        const templateParams = {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
        };

      
        emailjs.send(serviceID, templateID, templateParams, publicKey)
            .then(() => {
               
                const phoneNumber = "6282363989013"; 
                const waMessage = `Halo Ospaldo, nama saya *${formData.name}* (${formData.email}).%0A%0A*Pesan:*%0A${formData.message}`;
                const waUrl = `https://wa.me/${phoneNumber}?text=${waMessage}`;
                
                window.open(waUrl, '_blank');

                alert("Pesan terkirim ke Email & dialihkan ke WhatsApp!");
                setFormData({ name: "", email: "", message: "" });
            })
            .catch((err) => {
                console.error("FAILED...", err);
                alert("Gagal mengirim email. Silakan coba kirim melalui WhatsApp di tab 'Contact Methods'.");
            })
            .finally(() => {
                setIsSending(false);
            });
    };

    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-800 overflow-hidden" id="contact">
            <div className="container px-4 mx-auto">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                            Get in <span className="text-blue-600 dark:text-blue-400">Touch</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Reach out to collaborate, discuss opportunities, or just say hello!
                        </p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex justify-center mb-12" data-aos="fade-up">
                        <div className="bg-white dark:bg-gray-900 p-1 flex rounded-full shadow-lg border border-gray-200 dark:border-gray-700">
                            {[
                                { id: 'form', label: 'Contact Form', icon: 'bx-edit' },
                                { id: 'methods', label: 'Contact Methods', icon: 'bx-share-alt' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 ${activeTab === tab.id
                                        ? 'bg-blue-600 text-white shadow-lg'
                                        : 'text-gray-700 dark:text-gray-300 hover:text-blue-600'
                                        }`}
                                >
                                    <i className={`bx ${tab.icon} text-xl`}></i>
                                    <span>{tab.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form Tab */}
                    {activeTab === 'form' && (
                        <div className="max-w-2xl mx-auto" data-aos="fade-up">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSending}
                                            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                            placeholder="Your Name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSending}
                                            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                            placeholder="Your Email"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSending}
                                            rows="5"
                                            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                                            placeholder="Your Message"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={isSending}
                                        className="w-full py-4 px-6 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <i className={`bx ${isSending ? 'bx-loader-alt bx-spin' : 'bx-send'} text-xl`}></i>
                                        <span>{isSending ? 'Sending Message...' : 'Send Message & WhatsApp'}</span>
                                    </button>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Contact Methods Tab */}
                    {activeTab === 'methods' && (
                        <div className="grid lg:grid-cols-3 gap-8" data-aos="fade-up">
                            {contactMethods.map((method) => {
                                const colorClasses = getColorClasses(method.color);
                                return (
                                    <div key={method.id} className="group">
                                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 h-full shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                                            <div className="flex items-center mb-6">
                                                <div className={`w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center text-white mr-4 shadow-lg`}>
                                                    <i className={`bx ${method.icon} text-xl`}></i>
                                                </div>
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{method.type}</h3>
                                            </div>

                                            <div className="space-y-4">
                                                {method.details.map((detail, index) => (
                                                    <div
                                                        key={index}
                                                        className={`p-3 rounded-lg transition-all duration-300 cursor-pointer ${hoveredMethod === `${method.id}-${index}`
                                                            ? 'bg-gray-50 dark:bg-gray-800 scale-105'
                                                            : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                                                            }`}
                                                        onMouseEnter={() => setHoveredMethod(`${method.id}-${index}`)}
                                                        onMouseLeave={() => setHoveredMethod(null)}
                                                        onClick={() => detail.name === "Instagram" || detail.name === "GitHub" ? window.open(detail.value.startsWith('http') ? detail.value : `https://${detail.value}`, '_blank') : null}
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <i className={`bx ${detail.icon} text-2xl`} style={{ color: detail.color }}></i>
                                                            <div className="overflow-hidden">
                                                                <p className="font-bold text-gray-900 dark:text-white text-sm">{detail.name}</p>
                                                                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{detail.value}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Contact;