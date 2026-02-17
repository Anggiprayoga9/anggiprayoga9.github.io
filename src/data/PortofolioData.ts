import { Monitor, Palette, ClockCheck } from "lucide-react";

// === PT ASA IMAGES ===
import asaMain from "../assets/images/portofolio/pt-asa/web_pt_asa.jpeg";
import asaImage1 from "../assets/images/portofolio/pt-asa/web_pt_asa_admin_dashboard.jpeg";
import asaImage2 from "../assets/images/portofolio/pt-asa/web_pt_asa_profile.jpeg";
import asaImage3 from "../assets/images/portofolio/pt-asa/web_pt_asa_visimisi.jpeg";
import asaImage4 from "../assets/images/portofolio/pt-asa/web_pt_asa_product.jpeg";
import asaImage5 from "../assets/images/portofolio/pt-asa/web_pt_asa_area.jpeg";
import asaImage6 from "../assets/images/portofolio/pt-asa/web_pt_asa_admin_product.jpeg";

// === KOPABA IMAGES ===
import kopabaMain from "../assets/images/portofolio/kopaba/web_kopaba.jpeg";
import kopabaImage1 from "../assets/images/portofolio/kopaba/web_kopaba_berita.jpeg";
import kopabaImage2 from "../assets/images/portofolio/kopaba/web_kopaba_detail_berita.jpeg";
import kopabaImage3 from "../assets/images/portofolio/kopaba/web_kopaba_struktur.jpeg";
import kopabaImage4 from "../assets/images/portofolio/kopaba/web_kopaba_admin.jpeg";

// === BOOKING DOCTOR IMAGES ===
import bookingDoctorMain from "../assets/images/aga.png";

// === HRIS CREWMAN ===
const cremanMain = "https://images.unsplash.com/photo-1726137065519-c9a1b9eca951?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW50ZWNoJTIwYXBwbGljYXRpb258ZW58MXx8fHwxNzY1NDEzMDExfDA&ixlib=rb-4.1.0&q=80&w=1080";

// === UIUX Web ===
const UiUxWebMain = "https://media.istockphoto.com/id/2208156879/id/foto/pengembangan-ux-ui-bersama-dengan-desain-web-untuk-mengembangkan-desain-tata-letak-antarmuka.jpg?s=2048x2048&w=is&k=20&c=Ej-CAsEbEOFZVdlPW3LaFWcGo7BfpvqbOVSA3wNnouY=";
import UIUXWebImage1 from "../assets/images/portofolio/uiux-web/UIUX Web Alat Gunung.png";
import UIUXWebImage2 from "../assets/images/portofolio/uiux-web/UIUX Web Beuty1.png";
import UIUXWebImage3 from "../assets/images/portofolio/uiux-web/UIUX Web Beuty2.png";
import UIUXWebImage4 from "../assets/images/portofolio/uiux-web/UIUX Web Mobil1.png";
import UIUXWebImage5 from "../assets/images/portofolio/uiux-web/UIUX Web Mobil2.png";
import UIUXWebImage6 from "../assets/images/portofolio/uiux-web/UIUX Web Sekolah.png";

// === UIUX Mobile ===
const UiUxMobileMain = "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?q=80&w=1152&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
import UIUXMobileImage1 from "../assets/images/portofolio/uiux-mobile/bestd/UIUX_SplashScreen Best Destination.png";
import UIUXMobileImage2 from "../assets/images/portofolio/uiux-mobile/bestd/UIUX_Login Best Destination.png";
import UIUXMobileImage3 from "../assets/images/portofolio/uiux-mobile/bestd/UIUX_Register Best Destination.png";
import UIUXMobileImage4 from "../assets/images/portofolio/uiux-mobile/bestd/UIUX_Dashboard Best Destination.png";
import UIUXMobileImage5 from "../assets/images/portofolio/uiux-mobile/bestd/UIUX_Detail Best Destination.png";

const UiUxMobile2Main = "https://media.istockphoto.com/id/2169040419/id/foto/desainer-ux-ui-berdiskusi-dan-bertukar-pikiran-tentang-wireframe-untuk-prototipe-situs-web-dan.jpg?s=2048x2048&w=is&k=20&c=omb8K68pYaTMMxT6esebvDr1GnqVncQNpyV0jZrS_J8=";
import UIUXMobile2Image1 from "../assets/images/portofolio/uiux-mobile/hapfood/UIUX_Logo Hapfood.png";
import UIUXMobile2Image2 from "../assets/images/portofolio/uiux-mobile/hapfood/UIUX_Login Hapfood.png";
import UIUXMobile2Image3 from "../assets/images/portofolio/uiux-mobile/hapfood/UIUX_Regist Hapfood.png";
import UIUXMobile2Image4 from "../assets/images/portofolio/uiux-mobile/hapfood/UIUX_Home1.png";
import UIUXMobile2Image5 from "../assets/images/portofolio/uiux-mobile/hapfood/UIUX_Home2.png";

export const portfolioData = [

    // === PT. ASA ===
    {
        slug: "pt-asa",
        title: "Website Perusahaan Modern PT.ASA",
        category: "Company Website",
        description: `Media digital profesional yang menyajikan informasi perusahaan, layanan, dan nilai bisnis untuk membangun kepercayaan dan kredibilitas. Dilengkapi admin dashboard untuk mengelola konten dan data website dengan mudah.`,
        shortDescription: "Media digital profesional untuk branding dan manajemen konten.",
        image: asaMain,
        tags: ["Laravel", "Vite", "Tailwind CSS", "SEO", "MySQL"],
        color: "from-cyan-500 to-blue-500",
        liveUrl: "",
        githubUrl: "https://github.com/your-repo/ptasa",

        screenshots: [
            {
                src: asaMain,
                alt: "Halaman Utama Web PT.ASA",
                description:
                    "Desain Beranda yang elegan dengan tampilan produk unggulan, tampilan maps perusahaan dan integrasi feeds media sosial.",
            },
            {
                src: asaImage1,
                alt: "Dashboard Admin",
                description:
                    "Menyediakan manajemen konten dinamis untuk area, produk, profil perusahaan, visi & misi, testimoni, dan lainnya termasuk menampilkan informasi terkait jumlah pesan masuk yang belum dibaca.",
            },
            {
                src: asaImage2,
                alt: "Tampilan Menu Profil",
                description: "",
            },
            {
                src: asaImage3,
                alt: "Tampilan Menu Visi dan Misi",
                description: "",
            },
            {
                src: asaImage4,
                alt: "Tampilan Menu Produk",
                description: "",
            },
            {
                src: asaImage5,
                alt: "Tampilan Menu Area",
                description: "",
            },
            {
                src: asaImage6,
                alt: "Dashboard Admin Product",
                description: "",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === KOPABA ===
    {
        slug: "kopaba",
        title: "Website Perusahaan Modern KOPABA",
        category: "Company Website",
        description: `Media digital profesional yang menyajikan informasi perusahaan, dan layanan bisnis untuk jasa angkutan barang. Dilengkapi admin dashboard untuk mengelola konten dan data website dengan mudah.`,
        shortDescription: "Website jasa angkutan barang dengan admin dashboard.",
        image: kopabaMain,
        tags: ["Laravel", "Tailwind CSS", "SEO", "MySQL"],
        color: "from-purple-500 to-pink-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: kopabaMain,
                alt: "Halaman Utama KOPABA",
                description: "Beranda modern dan profesional.",
            },
            {
                src: kopabaImage1,
                alt: "Halaman Berita KOPABA",
                description: "",
            },
            {
                src: kopabaImage2,
                alt: "Halaman Detail Berita KOPABA",
                description: "",
            },
            {
                src: kopabaImage3,
                alt: "Halaman Struktur Organisasi KOPABA",
                description: "",
            },
            {
                src: kopabaImage4,
                alt: "Halaman Admin KOPABA",
                description: "",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === BOOKING DOCTOR ===
    {
        slug: "booking-doctor",
        title: "Booking Doctor Application (On Progress)",
        category: "Consulting App",
        description: `Platform digital untuk pemesanan jadwal konsultasi dokter yang dilengkapi admin dashboard guna mengelola data, jadwal, dan konten aplikasi.`,
        shortDescription: "Website booking untuk mendapatkan jadwal konsultasi dengan dokter.",
        image: bookingDoctorMain,
        tags: ["Laravel", "Tailwind CSS", "SEO", "MySQL"],
        color: "from-green-500 to-emerald-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: bookingDoctorMain,
                alt: "Halaman Utama KOPABA",
                description: "Beranda modern dan profesional.",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === HRIS SAMUDERA ===
    {
        slug: "hris-crewman",
        title: "HRIS Application PT. Samudera Indonesia",
        category: "HR Management",
        description:
            "Aplikasi pengelolaan data kru kapal dan pengelolaan data lainnya, seperti data penggajian, sertifikat, pemilik kapal dan lain-lain. ",
        shortDescription: "",
        image: cremanMain,
        tags: ["React", "Next.js", "Laravel", "PostgreSQL"],
        color: "from-indigo-500 to-purple-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: cremanMain,
                alt: "Halaman Utama HRIS CREWMANS",
                description: "Admin dashboard modern dan profesional.",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === UI/UX WEB ===
    {
        slug: "ui-ux-web",
        title: "Desain Aplikasi Website (FIGMA)",
        category: "UI/UX",
        description:
            "Desain aplikasi website untuk berbagai kebutuhan bisnis seperti landing page, company profile, e-commerce, dan lain-lain menggunakan Figma.",
        shortDescription: "",
        image: UiUxWebMain,
        tags: ["Figma", "Colorful", "Modern"],
        color: "from-orange-500 to-red-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: UIUXWebImage1,
                alt: "UI/UX Web Sewa Alat Gunung",
                description: "Desain aplikasi landing page data sewa alat gunung.",
            },
            {
                src: UIUXWebImage2,
                alt: "UI/UX Web Kecantikan 1",
                description: "Desain aplikasi landing page data kecantikan.",
            },
            {
                src: UIUXWebImage3,
                alt: "UI/UX Web Kecantikan 2",
                description: "Desain aplikasi landing page data kecantikan.",
            },
            {
                src: UIUXWebImage4,
                alt: "UI/UX Web Rental atau Penjualan Mobil 1",
                description: "Desain aplikasi landing page data rental atau penjualan mobil.",
            },
            {
                src: UIUXWebImage5,
                alt: "UI/UX Web Rental atau Penjualan Mobil 2",
                description: "Desain aplikasi landing page data rental atau penjualan mobil.",
            },
            {
                src: UIUXWebImage6,
                alt: "UI/UX Web Sekolah",
                description: "Desain aplikasi landing page sekolah.",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === UI/UX Mobile ===
    {
        slug: "ui-ux-mobile-1",
        title: "Desain Aplikasi Mobile (FIGMA)",
        category: "UI/UX",
        description:
            "Desain aplikasi mobile untuk malkukan booking data .....",
        shortDescription: "",
        image: UiUxMobileMain,
        tags: ["Figma", "Colorful", "Modern"],
        color: "from-pink-500 to-rose-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: UIUXMobileImage1,
                alt: "Tampilan Splash Screen Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobileImage2,
                alt: "Tampilan Login Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobileImage3,
                alt: "Tampilan Register Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobileImage4,
                alt: "Tampilan Home Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobileImage5,
                alt: "Tampilan Detail Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },

    // === UI/UX Mobile ===
    {
        slug: "ui-ux-mobile-2",
        title: "Desain Aplikasi Mobile (FIGMA)",
        category: "UI/UX",
        description:
            "Desain aplikasi mobile untuk malkukan booking data .....",
        shortDescription: "",
        image: UiUxMobile2Main,
        tags: ["Figma", "Colorful", "Modern"],
        color: "from-pink-500 to-rose-500",
        liveUrl: "",
        githubUrl: "#",

        screenshots: [
            {
                src: UIUXMobile2Image1,
                alt: "Tampilan Splash Screen Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobile2Image2,
                alt: "Tampilan Login Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobile2Image3,
                alt: "Tampilan Register Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobile2Image4,
                alt: "Tampilan Home Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
            {
                src: UIUXMobile2Image5,
                alt: "Tampilan Detail Best Destination",
                description: "Desain aplikasi mobile best destination.",
            },
        ],

        highlights: [
            {
                icon: Monitor,
                title: "100% Responsif",
                detail: "Memberikan pengalaman belanja terbaik di semua ukuran layar.",
            },
            {
                icon: Palette,
                title: "Desain UI/UX Modern",
                detail:
                    "Antarmuka pengguna yang bersih, intuitif, dan sesuai dengan tren desain terbaru.",
            },
            {
                icon: ClockCheck,
                title: "Pengembangan Cepat",
                detail:
                    "Proyek diselesaikan dan diluncurkan dalam waktu 3 minggu menggunakan metodologi Agile.",
            },
        ],
    },
];
