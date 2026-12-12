const GH = "https://github.com/RanggaDN"; // ganti USERNAME dengan username GitHub-mu
// Tombol "Lihat proyek" disembunyikan: baris github di tiap kartu diberi tanda //.
// Setelah repo dibuat, hapus tanda // di depan baris github untuk menampilkannya.

export const content = {
  email: "ranggadriya86@gmail.com",
  linkedin: "https://www.linkedin.com/in/rangga-driya-n",

  id: {
    nav: {
      about: "Tentang",
      skills: "Skill",
      projects: "Proyek",
      contact: "Kontak",
    },
    hero: {
      greeting: "Halo, saya",
      badge: "Terbuka untuk kerja",
      name: "Rangga Driya Nugraha",
      major: "Teknik Informatika · UNIKOM",
      tagline: "Web Developer · Data · AI Enthusiast",
      cta: "Hubungi saya",
      cta2: "Lihat tentang saya",
    },
    about: {
      title: "Tentang saya",
      summary:
        "Fresh graduate S1 Teknik Informatika (UNIKOM, IPK 3.43) dengan pengalaman magang sebagai Front-End Developer dan IT Support & Automation. Skripsi saya membandingkan arsitektur RAG untuk menekan halusinasi LLM. Saya bersertifikasi BNSP sebagai Certified Associate Data Scientist, terbiasa mengolah data dengan Excel dan Power BI, dan tertarik berkembang di bidang web, data, dan AI.",
      educationTitle: "Pendidikan",
      education: [
        {
          title: "S1 Teknik Informatika",
          place: "Universitas Komputer Indonesia (UNIKOM), Bandung",
          period: "2022 – 2026",
          note: "IPK 3.43 / 4.00",
        },
      ],
      experienceTitle: "Pengalaman",
      experience: [
        {
          role: "IT Support & Automation (Magang)",
          place: "PT Pride Chicken, Bandung",
          period: "Okt 2026 – Sekarang",
          points: [
            "Membuat absensi otomatis dengan integrasi mesin absensi dan spreadsheet.",
            "Merancang otomatisasi cuti dan izin pegawai dengan spreadsheet.",
            "Menyesuaikan implementasi dan tampilan sesuai kebutuhan bisnis perusahaan.",
          ],
        },
        {
          role: "Front-End Developer (Magang)",
          place: "PT Ambara, Bandung",
          period: "Sep – Nov 2025",
          points: [
            "Membangun antarmuka sistem informasi procurement (SvelteKit + TypeScript) bersama satu rekan.",
            "Mengubah desain UI/UX menjadi halaman web yang fungsional dan responsif.",
            "Mengintegrasikan antarmuka dengan REST API backend dan akses berbasis peran.",
          ],
        },
      ],
      orgTitle: "Organisasi",
      org: [
        {
          role: "Badan Pengawas",
          place: "UKM Kesenian SADAYA UNIKOM",
          period: "2025 – 2026",
        },
        {
          role: "Wakil Biro Peralatan dan Perlengkapan",
          place: "UKM Kesenian SADAYA UNIKOM",
          period: "2023 – 2024",
        },
        {
          role: "Panitia & Talent",
          place: "Pagelaran Seni Sadaya 2026",
          period: "2026",
        },
        {
          role: "Panitia & Talent",
          place: 'Pagelaran Seni "Harmoni Budaya 2024"',
          period: "2024",
        },
      ],
    },
    skills: {
      title: "Skill",
      groups: [
        {
          title: "Pemrograman & Web",
          items: [
            {
              name: "Python",
              logoUrl: "https://cdn.simpleicons.org/python/3776AB",
            },
            {
              name: "JavaScript",
              logoUrl: "https://cdn.simpleicons.org/javascript/F7DF1E",
            },
            {
              name: "TypeScript",
              logoUrl: "https://cdn.simpleicons.org/typescript/3178C6",
            },
            {
              name: "Go",
              logoUrl: "https://cdn.simpleicons.org/go/00ADD8",
            },
            {
              name: "Node.js",
              logoUrl: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
            },
            {
              name: "HTML5",
              logoUrl: "https://cdn.simpleicons.org/html5/E34F26",
            },
            {
              name: "CSS",
              logoUrl: "https://api.iconify.design/logos/css-3.svg",
            },
            {
              name: "React",
              logoUrl: "https://cdn.simpleicons.org/react/61DAFB",
            },
            {
              name: "SvelteKit",
              logoUrl: "https://cdn.simpleicons.org/svelte/FF3E00",
            },
            {
              name: "Svelte",
              logoUrl: "https://cdn.simpleicons.org/svelte/FF3E00",
            },
            {
              name: "Laravel",
              logoUrl: "https://cdn.simpleicons.org/laravel/FF2D20",
            },
          ],
        },
        {
          title: "Database & Backend",
          items: [
            {
              name: "SQL",
              logoUrl:
                "https://api.iconify.design/mdi/database-cog-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-cog-outline.svg?color=%238FDCC8",
            },
            {
              name: "PostgreSQL",
              logoUrl: "https://cdn.simpleicons.org/postgresql/4169E1",
            },
            {
              name: "ChromaDB",
              logoUrl:
                "https://api.iconify.design/mdi/database-search-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search-outline.svg?color=%238FDCC8",
            },
            {
              name: "Database Querying",
              logoUrl:
                "https://api.iconify.design/mdi/database-search.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search.svg?color=%238FDCC8",
            },
            {
              name: "RBAC",
              logoUrl:
                "https://api.iconify.design/mdi/account-lock-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/account-lock-outline.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "Data & Analitik",
          items: [
            {
              name: "Analisis Data",
              logoUrl:
                "https://api.iconify.design/mdi/chart-box-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/chart-box-outline.svg?color=%238FDCC8",
            },
            {
              name: "Analisis Sentimen",
              logoUrl:
                "https://api.iconify.design/mdi/comment-check-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/comment-check-outline.svg?color=%238FDCC8",
            },
            {
              name: "Power BI",
              logoUrl:
                "https://api.iconify.design/logos/microsoft-power-bi.svg",
            },
            {
              name: "SVM",
              logoUrl:
                "https://api.iconify.design/mdi/chart-scatter-plot.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/chart-scatter-plot.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "AI & Bahasa Alami",
          items: [
            {
              name: "Artificial Intelligence",
              logoUrl:
                "https://api.iconify.design/mdi/brain.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/brain.svg?color=%238FDCC8",
            },
            {
              name: "Large Language Model (LLM)",
              logoUrl:
                "https://api.iconify.design/mdi/head-cog-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/head-cog-outline.svg?color=%238FDCC8",
            },
            {
              name: "Retrieval-Augmented Generation (RAG)",
              logoUrl:
                "https://api.iconify.design/mdi/database-search.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search.svg?color=%238FDCC8",
            },
            {
              name: "Natural Language Processing (NLP)",
              logoUrl:
                "https://api.iconify.design/mdi/format-text-variant-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/format-text-variant-outline.svg?color=%238FDCC8",
            },
            {
              name: "Chatbot",
              logoUrl:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "Otomatisasi & Produktivitas",
          items: [
            {
              name: "Otomatisasi",
              logoUrl:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%238FDCC8",
            },
            {
              name: "JSON",
              logoUrl: "https://cdn.simpleicons.org/json/000000",
              logoUrlDark: "https://cdn.simpleicons.org/json/FFFFFF",
            },
            {
              name: "Google Workspace",
              logoUrl: "https://api.iconify.design/logos/google-workspace.svg",
            },
          ],
        },
        {
          title: "Sertifikasi & Jaringan",
          items: [
            {
              name: "BNSP Associate Data Scientist",
              logoUrl: "https://bnsp.go.id/assets/images/bnsp-logo.webp",
            },
            {
              name: "Cisco CCNA",
              logoUrl: "https://cdn.simpleicons.org/cisco/049FD9",
            },
            {
              name: "MikroTik MTCNA",
              logoUrl: "https://cdn.simpleicons.org/mikrotik/293239",
              logoUrlDark: "https://cdn.simpleicons.org/mikrotik/FFFFFF",
            },
          ],
        },
      ],
    },
    projects: {
      title: "Proyek & Pengalaman",
      viewLabel: "Lihat proyek",
      prevLabel: "Foto sebelumnya",
      nextLabel: "Foto berikutnya",
      items: [
        {
          title: "Studi Komparatif Arsitektur RAG",
          description:
            "Skripsi: membandingkan 4 arsitektur RAG (Vanilla, Hybrid, HyDE, CRAG) pada 6 model LLM dengan 3.000 eksperimen dan uji Friedman. Hybrid RAG menurunkan halusinasi dari 0,49 menjadi 0,32.",
          tags: ["Python", "RAG", "LLM", "ChromaDB"],
          images: [
            "/projects/rag-1.png",
            "/projects/rag-2.png",
            "/projects/rag-3.png",
          ],
          // github: `${GH}/rag-architecture-comparison`,
        },
        {
          title: "Sistem Informasi Procurement (Kerja Praktek)",
          description:
            "Aplikasi web pengadaan barang yang mengotomasi alur PR, RFQ, PO, Goods Receipt, hingga Invoice, dengan pemilihan vendor metode AHP dan akses berbasis peran. Dikerjakan berdua; saya mengerjakan sisi frontend (SvelteKit + TypeScript), backend memakai Go dan PostgreSQL.",
          tags: ["SvelteKit", "TypeScript", "Go", "PostgreSQL"],
          images: [
            "/projects/procurement-1.png",
            "/projects/procurement-2.png",
            "/projects/procurement-3.png",
          ],
          // tanpa baris github, karena kode milik perusahaan
        },
        {
          title: "Absensi dan Payroll Perusahaan",
          description:
            "Sistem berbasis Google Sheets untuk sebuah perusahaan di Bandung (nama dirahasiakan): rekap absensi dari mesin absensi, rekap cuti dan sakit, penggajian dengan slip gaji, kasbon, dan laporan harian.",
          tags: ["Google Sheets", "Otomatisasi", "HR"],
          images: [
            "/projects/hrsheet-1.png",
            "/projects/hrsheet-2.png",
            "/projects/hrsheet-3.png",
          ],
        },
        {
          title: "HR Management System",
          description:
            "Aplikasi web HR sebagai pengembangan lanjutan dari sistem spreadsheet, dikerjakan bersama tim (React, TypeScript, Laravel): absensi terintegrasi mesin ZKTeco, pengajuan cuti, izin, dan lembur, jadwal shift, serta potongan gaji dengan akses berbasis peran. Masih dalam pengembangan.",
          tags: ["React", "TypeScript", "Laravel"],
          images: [
            "/projects/bioattend-1.png",
            "/projects/bioattend-2.png",
            "/projects/bioattend-3.png",
          ],
        },
        {
          title: "Chatbot Keuangan WhatsApp",
          description:
            "Bot keuangan WhatsApp: catat transaksi dengan bahasa natural lewat LLM (Groq), simpan ke Google Sheets, lengkap dengan dasbor web dan panel admin multi-pengguna.",
          tags: ["Node.js", "Svelte", "Groq", "Google Sheets"],
          images: [
            "/projects/bot-1.png",
            "/projects/bot-2.png",
            "/projects/bot-3.png",
          ],
          // github: `${GH}/wa-money-bot`,
        },
        {
          title: "Analisis Emosi Komentar YouTube",
          description:
            "Crawling komentar YouTube, pelabelan emosi dengan lexicon, dan klasifikasi SVM + TF-IDF (akurasi 0,89).",
          tags: ["Python", "NLP", "SVM"],
          images: [
            "/projects/sna-1.png",
            "/projects/sna-2.png",
            "/projects/sna-3.png",
          ],
          // github: `${GH}/sna-youtube-comments`,
        },
      ],
    },
    contact: {
      title: "Kontak",
      description:
        "Punya peluang atau ingin berdiskusi? Silakan hubungi saya melalui email atau LinkedIn.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
    },
    footer: "© 2026 Rangga Driya Nugraha",
  },

  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      badge: "Open to work",
      name: "Rangga Driya Nugraha",
      major: "Informatics Engineering · UNIKOM",
      tagline: "Web Developer · Data · AI Enthusiast",
      cta: "Get in touch",
      cta2: "More about me",
    },
    about: {
      title: "About me",
      summary:
        "Fresh Informatics Engineering graduate (UNIKOM, GPA 3.43) with internship experience as a Front-End Developer and in IT Support & Automation. My thesis compared RAG architectures for reducing LLM hallucination. I hold a BNSP Certified Associate Data Scientist certification, work comfortably with Excel and Power BI, and want to grow in web development, data, and AI.",
      educationTitle: "Education",
      education: [
        {
          title: "B.Sc. in Informatics Engineering",
          place: "Universitas Komputer Indonesia (UNIKOM), Bandung",
          period: "2022 – 2026",
          note: "GPA 3.43 / 4.00",
        },
      ],
      experienceTitle: "Experience",
      experience: [
        {
          role: "IT Support & Automation (Intern)",
          place: "PT Pride Chicken, Bandung",
          period: "Oct 2026 – Present",
          points: [
            "Built automated attendance integrating the attendance machine with spreadsheets.",
            "Designed spreadsheet-based automation for employee leave and permission requests.",
            "Adjusted the implementation and interface to fit the company's business needs.",
          ],
        },
        {
          role: "Front-End Developer (Intern)",
          place: "PT Ambara, Bandung",
          period: "Sep – Nov 2025",
          points: [
            "Built the interface of a procurement information system (SvelteKit + TypeScript) together with a teammate.",
            "Turned UI/UX designs into functional, responsive pages.",
            "Integrated the interface with the backend REST API and role-based access.",
          ],
        },
      ],
      orgTitle: "Organizations",
      org: [
        {
          role: "Supervisory Board",
          place: "SADAYA Arts Club, UNIKOM",
          period: "2025 – 2026",
        },
        {
          role: "Deputy, Equipment & Supplies Bureau",
          place: "SADAYA Arts Club, UNIKOM",
          period: "2023 – 2024",
        },
        {
          role: "Committee Member & Performer",
          place: 'Arts Performance "Harmoni Budaya 2024"',
          period: "2024",
        },
        {
          role: "Committee Member & Talent",
          place: "Sadaya Arts Performance 2026",
          period: "2026",
        },
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        {
          title: "Programming & Web",
          items: [
            {
              name: "Python",
              logoUrl: "https://cdn.simpleicons.org/python/3776AB",
            },
            {
              name: "JavaScript",
              logoUrl: "https://cdn.simpleicons.org/javascript/F7DF1E",
            },
            {
              name: "TypeScript",
              logoUrl: "https://cdn.simpleicons.org/typescript/3178C6",
            },
            {
              name: "Go",
              logoUrl: "https://cdn.simpleicons.org/go/00ADD8",
            },
            {
              name: "Node.js",
              logoUrl: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
            },
            {
              name: "HTML5",
              logoUrl: "https://cdn.simpleicons.org/html5/E34F26",
            },
            {
              name: "CSS",
              logoUrl: "https://api.iconify.design/logos/css-3.svg",
            },
            {
              name: "React",
              logoUrl: "https://cdn.simpleicons.org/react/61DAFB",
            },
            {
              name: "SvelteKit",
              logoUrl: "https://cdn.simpleicons.org/svelte/FF3E00",
            },
            {
              name: "Svelte",
              logoUrl: "https://cdn.simpleicons.org/svelte/FF3E00",
            },
            {
              name: "Laravel",
              logoUrl: "https://cdn.simpleicons.org/laravel/FF2D20",
            },
            {
              name: "Web Development",
              logoUrl:
                "https://api.iconify.design/mdi/code-tags.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/code-tags.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "Database & Backend",
          items: [
            {
              name: "SQL",
              logoUrl:
                "https://api.iconify.design/mdi/database-cog-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-cog-outline.svg?color=%238FDCC8",
            },
            {
              name: "PostgreSQL",
              logoUrl: "https://cdn.simpleicons.org/postgresql/4169E1",
            },
            {
              name: "ChromaDB",
              logoUrl:
                "https://api.iconify.design/mdi/database-search-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search-outline.svg?color=%238FDCC8",
            },
            {
              name: "Database Querying",
              logoUrl:
                "https://api.iconify.design/mdi/database-search.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search.svg?color=%238FDCC8",
            },
            {
              name: "RBAC",
              logoUrl:
                "https://api.iconify.design/mdi/account-lock-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/account-lock-outline.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "Data & Analytics",
          items: [
            {
              name: "Data Analysis",
              logoUrl:
                "https://api.iconify.design/mdi/chart-box-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/chart-box-outline.svg?color=%238FDCC8",
            },
            {
              name: "Sentiment Analysis",
              logoUrl:
                "https://api.iconify.design/mdi/comment-check-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/comment-check-outline.svg?color=%238FDCC8",
            },
            {
              name: "Power BI",
              logoUrl:
                "https://api.iconify.design/logos/microsoft-power-bi.svg",
            },
            {
              name: "SVM",
              logoUrl:
                "https://api.iconify.design/mdi/chart-scatter-plot.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/chart-scatter-plot.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "AI & Language Technologies",
          items: [
            {
              name: "Artificial Intelligence",
              logoUrl:
                "https://api.iconify.design/mdi/brain.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/brain.svg?color=%238FDCC8",
            },
            {
              name: "Large Language Model (LLM)",
              logoUrl:
                "https://api.iconify.design/mdi/head-cog-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/head-cog-outline.svg?color=%238FDCC8",
            },
            {
              name: "Retrieval-Augmented Generation (RAG)",
              logoUrl:
                "https://api.iconify.design/mdi/database-search.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/database-search.svg?color=%238FDCC8",
            },
            {
              name: "Natural Language Processing (NLP)",
              logoUrl:
                "https://api.iconify.design/mdi/format-text-variant-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/format-text-variant-outline.svg?color=%238FDCC8",
            },
            {
              name: "Chatbot",
              logoUrl:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%238FDCC8",
            },
          ],
        },
        {
          title: "Automation & Productivity",
          items: [
            {
              name: "Automation",
              logoUrl:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%23459A88",
              logoUrlDark:
                "https://api.iconify.design/mdi/robot-outline.svg?color=%238FDCC8",
            },
            {
              name: "JSON",
              logoUrl: "https://cdn.simpleicons.org/json/000000",
              logoUrlDark: "https://cdn.simpleicons.org/json/FFFFFF",
            },
            {
              name: "Google Workspace",
              logoUrl: "https://api.iconify.design/logos/google-workspace.svg",
            },
          ],
        },
        {
          title: "Certifications & Networking",
          items: [
            {
              name: "BNSP Associate Data Scientist",
              logoUrl: "https://bnsp.go.id/assets/images/bnsp-logo.webp",
            },
            {
              name: "Cisco CCNA",
              logoUrl: "https://cdn.simpleicons.org/cisco/049FD9",
            },
            {
              name: "MikroTik MTCNA",
              logoUrl: "https://cdn.simpleicons.org/mikrotik/293239",
              logoUrlDark: "https://cdn.simpleicons.org/mikrotik/FFFFFF",
            },
          ],
        },
      ],
    },
    projects: {
      title: "Projects & Experience",
      viewLabel: "View project",
      prevLabel: "Previous photo",
      nextLabel: "Next photo",
      items: [
        {
          title: "Comparative Study of RAG Architectures",
          description:
            "Thesis: compared 4 RAG architectures (Vanilla, Hybrid, HyDE, CRAG) across 6 LLMs through 3,000 experiments and a Friedman test. Hybrid RAG reduced hallucinations from 0.49 to 0.32.",
          tags: ["Python", "RAG", "LLM", "ChromaDB"],
          images: [
            "/projects/rag-1.png",
            "/projects/rag-2.png",
            "/projects/rag-3.png",
          ],
          // github: `${GH}/rag-architecture-comparison`,
        },
        {
          title: "Procurement Information System (Internship Project)",
          description:
            "A web-based procurement application that automates the PR, RFQ, PO, Goods Receipt, and Invoice workflows, with AHP-based vendor selection and role-based access. Built by a two-person team; I worked on the frontend (SvelteKit + TypeScript), with a Go and PostgreSQL backend.",
          tags: ["SvelteKit", "TypeScript", "Go", "PostgreSQL"],
          images: [
            "/projects/procurement-1.png",
            "/projects/procurement-2.png",
            "/projects/procurement-3.png",
          ],
        },
        {
          title: "Company Attendance & Payroll",
          description:
            "A Google Sheets-based system for a company in Bandung (name withheld): attendance summaries from the attendance machine, leave and sick-day recaps, payroll with payslips, cash advances, and daily reports.",
          tags: ["Google Sheets", "Automation", "HR"],
          images: [
            "/projects/hrsheet-1.png",
            "/projects/hrsheet-2.png",
            "/projects/hrsheet-3.png",
          ],
        },
        {
          title: "HR Management System",
          description:
            "A web-based HR app as the follow-up to the spreadsheet system, built with a team (React, TypeScript, Laravel): attendance integrated with ZKTeco machines, leave, permission, and overtime requests, shift schedules, and role-based payroll deductions. Still in development.",
          tags: ["React", "TypeScript", "Laravel"],
          images: [
            "/projects/bioattend-1.png",
            "/projects/bioattend-2.png",
            "/projects/bioattend-3.png",
          ],
        },
        {
          title: "WhatsApp Finance Chatbot",
          description:
            "A WhatsApp finance bot that records transactions in natural language using an LLM (Groq), saves them to Google Sheets, and includes a web dashboard and multi-user admin panel.",
          tags: ["Node.js", "Svelte", "Groq", "Google Sheets"],
          images: [
            "/projects/bot-1.png",
            "/projects/bot-2.png",
            "/projects/bot-3.png",
          ],
          // github: `${GH}/wa-money-bot`,
        },
        {
          title: "Emotion Analysis of YouTube Comments",
          description:
            "Crawled YouTube comments, labeled emotions using a lexicon, and classified them with SVM + TF-IDF (0.89 accuracy).",
          tags: ["Python", "NLP", "SVM"],
          images: [
            "/projects/sna-1.png",
            "/projects/sna-2.png",
            "/projects/sna-3.png",
          ],
          // github: `${GH}/sna-youtube-comments`,
        },
      ],
    },
    contact: {
      title: "Contact",
      description:
        "Have an opportunity or want to talk? Feel free to reach me by email or LinkedIn.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
    },
    footer: "© 2026 Rangga Driya Nugraha",
  },
};
