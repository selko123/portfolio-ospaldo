import { useState, useEffect } from "react";

const technicalSkillsData = [
    {
        id: 1,
        category: "Frontend Development",
        skills: [{ name: "Dart", level: 80, icon: "bxl-flutter", color: "#00C4B4" }],
        icon: "bx-laptop",
        color: "#0d6efd"
    },
    {
        id: 2,
        category: "Backend Development",
        skills: [
            { name: "Python", level: 90, icon: "bxl-python", color: "#3776AB" },
            { name: "Golang", level: 85, icon: "bxl-go-lang", color: "#00ADD8" },
        ],
        icon: "bx-server",
        color: "#198754"
    },
    {
        id: 3,
        category: "Database & Cloud",
        skills: [
            { name: "MySQL", level: 90, icon: "bx-cylinder", color: "#4479A1" },
        ],
        icon: "bx-cloud",
        color: "#fd7e14"
    }
];

const softSkillsData = [
    { id: 1, name: "Pemecahan Masalah", description: "Saya memiliki kemampuan analitis yang kuat untuk mengidentifikasi dan menyelesaikan masalah teknis secara efektif", level: 85, icon: "bx bx-book-open", color: "#0d6efd" },
    { id: 2, name: "Kolaborasi Tim", description: "Saya bekerja dengan baik dalam tim lintas fungsi, berkontribusi pada proyek bersama, dan berkomunikasi secara efektif dengan anggota tim", level: 90, icon: "bx-group", color: "#198754" },
    { id: 3, name: "Kepemimpinan", description: "saya memiliki pengalaman memimpin proyek kecil mau pun besar dan memotivasi tim untuk mencapai tujuan bersama", level: 95, icon: "bx-crown", color: "#fd7e14" },
    { id: 4, name: "Kemampuan beradaptasi", description: "Saya cepat belajar teknologi baru dan dapat beradaptasi dengan perubahan dalam lingkungan kerja yang dinamis", level: 90, icon: "bx-refresh", color: "#6610f2" },
    { id: 5, name: "Komunikasi", description: "Saya mampu menyampaikan ide dan informasi teknis dengan jelas kepada rekan kerja, manajer, dan pemangku kepentingan non-teknis", level: 70, icon: "bx-chat", color: "#dc3545" },
    { id: 6, name: "Manajemen Waktu", description: "Saya dapat mengelola waktu saya dengan efektif, menetapkan prioritas, dan menyelesaikan tugas tepat waktu dalam lingkungan yang serba cepat", level: 95, icon: "bx-time", color: "#20c997" }
];

const toolsData = [
    {
        id: 1,
        category: "Development Tools",
        tools: [{ name: "VS Code", icon: "bx-code-alt", color: "#007ACC" }, { name: "GitHub", icon: "bxl-github", color: "#181717" }],
        icon: "bx-wrench",
        color: "#0d6efd"
    },
    {
        id: 2,
        category: "Design Tools",
        tools: [{ name: "Canva", icon: "bx-palette", color: "#00C4CC" }],
        icon: "bx-paint",
        color: "#198754"
    },
    {
        id: 3,
        category: "Testing & Deployment",
        tools: [{ name: "Jest", icon: "bx-test-tube", color: "#C21325" }, { name: "Cypress", icon: "bx-bug", color: "#17202C" }, { name: "Heroku", icon: "bx-server", color: "#430098" }],
        icon: "bx-cog",
        color: "#fd7e14"
    }
];

const certificationsData = [
    {
        id: 1,
        name: "AI Fluency Training",
        issuer: "Microsoft dan International Organisation of Employers (IOE)",
        year: "2026",
        description: " Sertifikasi ini diberikan kepada individu yang telah menyelesaikan pelatihan intensif tentang kecerdasan buatan, menunjukkan pemahaman mendalam tentang konsep AI, algoritma, dan penerapannya dalam berbagai industri.",
        image: "/assets/AI.png",
        icon: "bx-badge-check",
        color: "#0d6efd"
    },
    {
        id: 4,
        name: "Sertifikasi GEMASTIK 2025 - Kota Cerdas (Smart City)",
        issuer: "Academy of Informatics and Computer Science, Telkom University",
        year: "2025",
        description: "Sertifikasi ini diberikan kepada individu yang telah berhasil menyelesaikan proyek inovatif dalam bidang kota cerdas, menunjukkan kemampuan dalam merancang solusi teknologi untuk meningkatkan kualitas hidup.",
        image: "/assets/Sertifikat Ospaldo.png",
        icon: "bx-badge-check",
        color: "#0d6efd"
    },
    {
        id: 2,
        name: "AI-based hospital services",
        issuer: "project rs-AI",
        year: "2025",
        description: "proyek ini bertujuan untuk mengembangkan layanan pengobatan berbasis AI yang dapat meningkatkan efisiensi operasional, meningkatkan pengalaman pasien, dan memberikan wawasan yang lebih baik untuk pengambilan keputusan klinis.",
        image: "/assets/image.png",
        icon: "bx-mobile-alt",
        color: "#198754"
    },
    {
        id: 3,
        name: "App mobile silsilah",
        issuer: "Project mobile silsilah",
        year: "2025",
        description: "Sebuah aplikasi mobile yang dirancang untuk membantu pengguna dalam membuat dan mengelola pohon keluarga mereka, memungkinkan mereka untuk melacak garis keturunan, berbagi informasi dengan anggota keluarga, dan menyimpan kenangan berharga dalam satu platform yang mudah digunakan.",
        image: "/assets/image copy.png",
        icon: "bx-mobile-alt",
        color: "#198754"
    }
];

const Skills = () => {
    const [activeTab, setActiveTab] = useState('technical');
    const [hoveredSkill, setHoveredSkill] = useState(null);
    const [hoveredTool, setHoveredTool] = useState(null);
    const [hoveredSoft, setHoveredSoft] = useState(null);
    const [hoveredCert, setHoveredCert] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash;
            if (hash.startsWith("#cert-")) {
                setActiveTab('certifications');

                setTimeout(() => {
                    const targetId = hash.substring(1);
                    const element = document.getElementById(targetId);
                    if (element) {
                        element.scrollIntoView({ behavior: "smooth", block: "center" });
                    }
                }, 300);
            }
        };

        window.addEventListener("hashchange", handleHashChange);
        handleHashChange();

        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    const getColorClasses = (color) => {
        const colorMap = {
            '#0d6efd': { bg: 'bg-blue-500', text: 'text-blue-500', bgLight: 'bg-blue-50', border: 'border-blue-500', progress: 'bg-blue-500' },
            '#198754': { bg: 'bg-green-500', text: 'text-green-500', bgLight: 'bg-green-50', border: 'border-green-500', progress: 'bg-green-500' },
            '#fd7e14': { bg: 'bg-orange-500', text: 'text-orange-500', bgLight: 'bg-orange-50', border: 'border-orange-500', progress: 'bg-orange-500' },
            '#6610f2': { bg: 'bg-purple-500', text: 'text-purple-500', bgLight: 'bg-purple-50', border: 'border-purple-500', progress: 'bg-purple-500' },
            '#dc3545': { bg: 'bg-red-500', text: 'text-red-500', bgLight: 'bg-red-50', border: 'border-red-500', progress: 'bg-red-500' },
            '#20c997': { bg: 'bg-teal-500', text: 'text-teal-500', bgLight: 'bg-teal-50', border: 'border-teal-500', progress: 'bg-teal-500' }
        };
        return colorMap[color] || colorMap['#0d6efd'];
    };

    const ProgressBar = ({ level, color }) => {
        const colorClasses = getColorClasses(color);
        return (
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                    className={`h-full ${colorClasses.progress} transition-all duration-1000 ease-out rounded-full`}
                    style={{ width: `${level}%` }}
                ></div>
            </div>
        );
    };

    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-800 overflow-hidden" id="skills">
            <div className="container px-4 mx-auto">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                            Skills & <span className="text-blue-600 dark:text-blue-400">Expertise</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Technical competencies and professional skills I've developed through experience and continuous learning
                        </p>
                    </div>

                    <div className="flex justify-center mb-12" data-aos="fade-up">
                        <div className="bg-white dark:bg-gray-900 p-1 flex flex-wrap justify-center rounded-full shadow-lg border border-gray-200 dark:border-gray-700">
                            {[
                                { id: 'technical', label: 'Technical', icon: 'bx-code-curly' },
                                { id: 'soft', label: 'Soft Skills', icon: 'bx-chat' },
                                { id: 'tools', label: 'Tools', icon: 'bx-wrench' },
                                { id: 'certifications', label: 'Sertifikat & Project', icon: 'bx-award' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 text-sm sm:text-base ${activeTab === tab.id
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

                    {activeTab === 'technical' && (
                        <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
                            {technicalSkillsData.map((category) => {
                                const colorClasses = getColorClasses(category.color);
                                return (
                                    <div key={category.id} className="group" data-aos="fade-up">
                                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 h-full shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                                            <div className="flex items-center mb-6">
                                                <div className={`w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center text-white mr-4 shadow-lg`}><i className={`bx ${category.icon} text-xl`}></i></div>
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.category}</h3>
                                            </div>
                                            <div className="space-y-4">
                                                {category.skills.map((skill, index) => (
                                                    <div key={index} onMouseEnter={() => setHoveredSkill(`${category.id}-${index}`)} onMouseLeave={() => setHoveredSkill(null)} className={`p-3 rounded-lg transition-all duration-300 ${hoveredSkill === `${category.id}-${index}` ? 'bg-gray-50 dark:bg-gray-800 scale-105' : ''}`}>
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div className="flex items-center"><i className={`bx ${skill.icon} text-lg mr-2`} style={{ color: skill.color }}></i><span className="font-semibold text-gray-900 dark:text-white">{skill.name}</span></div>
                                                            <span className="text-sm font-bold text-gray-600 dark:text-gray-400">{skill.level}%</span>
                                                        </div>
                                                        <ProgressBar level={skill.level} color={skill.color} />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {activeTab === 'soft' && (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                            {softSkillsData.map((skill) => {
                                const colorClasses = getColorClasses(skill.color);
                                return (
                                    <div key={skill.id} onMouseEnter={() => setHoveredSoft(skill.id)} onMouseLeave={() => setHoveredSoft(null)} className={`bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 cursor-pointer ${hoveredSoft === skill.id ? `${colorClasses.border} -translate-y-2` : 'border-transparent hover:-translate-y-1'}`}>
                                        <div className="text-center">
                                            <div className={`w-16 h-16 ${colorClasses.bg} rounded-full flex items-center justify-center text-white mx-auto mb-4 shadow-lg ${hoveredSoft === skill.id ? 'scale-110 rotate-12' : ''}`}><i className={`bx ${skill.icon} text-2xl`}></i></div>
                                            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{skill.name}</h4>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{skill.description}</p>
                                            <ProgressBar level={skill.level} color={skill.color} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {activeTab === 'tools' && (
                        <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
                            {toolsData.map((category) => {
                                const colorClasses = getColorClasses(category.color);
                                return (
                                    <div key={category.id} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                                        <div className="flex items-center mb-6">
                                            <div className={`w-12 h-12 ${colorClasses.bg} rounded-full flex items-center justify-center text-white mr-4 shadow-lg`}><i className={`bx ${category.icon} text-xl`}></i></div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{category.category}</h3>
                                        </div>
                                        <div className="grid grid-cols-2 gap-3">
                                            {category.tools.map((tool, index) => (
                                                <div key={index} className="flex items-center space-x-2 p-2 rounded-lg border border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                                                    <i className={`bx ${tool.icon} text-2xl`} style={{ color: tool.color }}></i>
                                                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{tool.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {activeTab === 'certifications' && (
                        <div className="flex flex-wrap justify-center gap-8 animate-fade-in" data-aos="fade-up">
                            {certificationsData.map((cert) => (
                                <div
                                    key={cert.id}
                                    id={`cert-${cert.id}`}
                                    onMouseEnter={() => setHoveredCert(cert.id)}
                                    onMouseLeave={() => setHoveredCert(null)}
                                    className={`w-full max-w-sm bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${hoveredCert === cert.id ? 'border-blue-500 -translate-y-2' : 'border-transparent'}`}
                                >
                                    <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-video flex items-center justify-center border-b dark:border-gray-700">
                                        {cert.image ? (
                                            <>
                                                <img
                                                    src={cert.image}
                                                    alt={cert.name}
                                                    onClick={() => setSelectedImage(cert.image)}
                                                    className={`w-full h-full object-contain cursor-pointer transition-transform duration-500 ${hoveredCert === cert.id ? 'scale-105' : ''}`}
                                                />
                                                <button
                                                    onClick={() => setSelectedImage(cert.image)}
                                                    className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/75 hover:bg-black text-white text-xs font-semibold rounded-full flex items-center gap-1.5 shadow-lg transition-all duration-300 z-10"
                                                >
                                                    <i className="bx bx-show text-sm"></i>
                                                    <span>Lihat</span>
                                                </button>
                                            </>
                                        ) : (
                                            <div className="flex items-center justify-center h-full text-gray-400"><i className="bx bx-image text-5xl"></i></div>
                                        )}
                                        <div className="absolute top-3 right-3 px-2 py-1 bg-blue-600 text-white rounded text-[10px] font-bold shadow-sm z-10">{cert.year}</div>
                                    </div>
                                    <div className="p-6 text-left">
                                        <div className="flex items-center space-x-3 mb-3">
                                            <i className={`bx ${cert.icon} text-2xl text-blue-500`}></i>
                                            <h4 className="font-bold text-gray-900 dark:text-white leading-tight">{cert.name}</h4>
                                        </div>
                                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-3 uppercase tracking-wider">{cert.issuer}</p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic border-t border-gray-100 dark:border-gray-800 pt-3">"{cert.description}"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-4xl w-full flex justify-center">
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-10 right-0 text-white text-3xl hover:text-gray-300 transition-colors"
                        >
                            <i className="bx bx-x"></i>
                        </button>
                        <img
                            src={selectedImage}
                            alt="Preview"
                            className="max-h-[85vh] w-auto object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Skills;
