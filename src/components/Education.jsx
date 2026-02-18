import { useState } from "react";

const educationData = [
    {
        id: 1,
        degree: "Bachelor of Computer Science",
        major: " Informatika 💻",
        institution: "University of sattya terrabhinneka",
        period: "2024 - 2028",
        location: "Medan, Indonesia",
        gpa: "3.80/4.00",
        status: "student",
        description: "Seorang pengembang aplikasi yang suka dalam merancang, membangun, dan mengoptimalkan aplikasi mobile berbasis Android dan iOS. Berfokus pada pengalaman pengguna (UI/UX) yang intuitif, performa tinggi, serta integrasi backend yang andal.",
        courses: ["Data Structures", "Algorithms", "Database Systems", "Web Development","Mobile Programming"],
        achievements: [
            "Peserta lomba GEMASTIK 2025 tingkat nasional dalam bidang kota cerdas",
        ],
        icon: "bx-book-open",
        color: "#0d6efd"
    }, 
    {
        id: 2,
        degree: "Senior High School",
        major: "Teknik Komputer dan Jaringan 🛜.",
        institution: "SMK Negeri 1 PancurBatu",
        period: "2019 - 2022",
        location: "PancurBatu, Sumatera-utara",
        gpa: "98.5/100",
        status: "Graduated",
        description: "Memiliki dasar yang kuat dalam matematika dan ilmu komputer serta administrasi jaringan.",
        courses: ["Network Security", "Linux/Windows", "Troubleshooting", "Konfigurasi LAN/WAN"],
        achievements: [
            "Valedictorian - Top 5% of class",
            "Best Internship Value"
        ],
        icon: "bx-briefcase",
        color: "#6610f2"
    }
];

const Education = () => {
    const [hoveredCard, setHoveredCard] = useState(null);
    const [hoveredCourse, setHoveredCourse] = useState({ cardId: null, courseIndex: null });

    const getColorClasses = (color) => {
        const colorMap = {
            '#0d6efd': { bg: 'bg-blue-500', text: 'text-blue-500', bgLight: 'bg-blue-50', border: 'border-blue-500' },
            '#6610f2': { bg: 'bg-purple-500', text: 'text-purple-500', bgLight: 'bg-purple-50', border: 'border-purple-500' }
        };
        return colorMap[color] || colorMap['#0d6efd'];
    };

    return (
        <section className="py-20 bg-white dark:bg-gray-900 overflow-hidden" id="education">
            <div className="container px-4 mx-auto">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                            Educational <span className="text-blue-600 dark:text-blue-400">Background</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            My academic journey and continuous learning path in computer science
                        </p>
                    </div>

                    {/* Grid Riwayat Pendidikan */}
                    <div className="grid lg:grid-cols-2 gap-8">
                        {educationData.map((education) => {
                            const colorClasses = getColorClasses(education.color);
                            return (
                                <div key={education.id} className="group" data-aos="fade-up">
                                    <div
                                        className={`bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 h-full shadow-lg hover:shadow-2xl transition-all duration-300 border-2 relative overflow-hidden cursor-pointer ${
                                            hoveredCard === education.id
                                                ? `${colorClasses.border} -translate-y-2`
                                                : 'border-transparent hover:-translate-y-1'
                                        }`}
                                        onMouseEnter={() => setHoveredCard(education.id)}
                                        onMouseLeave={() => setHoveredCard(null)}
                                    >
                                        {/* Header Kartu */}
                                        <div className="flex items-start mb-6 relative z-10">
                                            <div className={`w-14 h-14 ${colorClasses.bg} rounded-full flex items-center justify-center text-white mr-4 shadow-lg transition-all duration-300 ${
                                                hoveredCard === education.id ? 'scale-110 rotate-12' : ''
                                            }`}>
                                                <i className={`bx ${education.icon} text-2xl`}></i>
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                                                    {education.degree}
                                                </h3>
                                                <h4 className={`text-lg font-semibold ${colorClasses.text} mb-2`}>
                                                    {education.major}
                                                </h4>
                                                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                                                    <span className="flex items-center"><i className="bx bx-buildings mr-1"></i> {education.institution}</span>
                                                    <span className="flex items-center"><i className="bx bx-calendar mr-1"></i> {education.period}</span>
                                                    <span className="flex items-center"><i className="bx bx-map mr-1"></i> {education.location}</span>
                                                </div>
                                                <div className="flex gap-2">
                                                    <span className={`px-3 py-1 ${colorClasses.bgLight} ${colorClasses.text} rounded-full text-sm font-bold border ${colorClasses.border}`}>
                                                        GPA: {education.gpa}
                                                    </span>
                                                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold border border-green-200 uppercase">
                                                        {education.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Konten */}
                                        <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                                            {education.description}
                                        </p>

                                        {/* Courses */}
                                        <div className="mb-6">
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Mata Pelajaran Kunci:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {education.courses.map((course, index) => (
                                                    <span
                                                        key={index}
                                                        className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
                                                            hoveredCourse.cardId === education.id && hoveredCourse.courseIndex === index
                                                                ? `${colorClasses.bg} text-white`
                                                                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600'
                                                        }`}
                                                        onMouseEnter={() => setHoveredCourse({ cardId: education.id, courseIndex: index })}
                                                        onMouseLeave={() => setHoveredCourse({ cardId: null, courseIndex: null })}
                                                    >
                                                        {course}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Achievements */}
                                        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-3 uppercase tracking-wider">Pencapaian:</p>
                                            <ul className="space-y-2">
                                                {education.achievements.map((achievement, index) => (
                                                    <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                                        <i className="bx bx-medal text-yellow-500 mr-2 text-lg"></i>
                                                        <span>{achievement}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;