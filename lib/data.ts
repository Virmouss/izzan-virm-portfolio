export const portfolioData = {
    hero: {
        name: "Izzan Alfadhil",
        headline: "Hey! I'm Izzan",
        sub_headline: "Developer from Bandung, Indonesia",
        bio: "Currently pursuing a career in Backend Developer and AI Engineer. Making scripts and tools as a hobby.",
    },
    contacts: [
        { label: "Resume", url: "https://drive.google.com/file/d/1uPfgN4wFMVx6TH4Qb3HzwT_cdLXbaQmZ/view?usp=sharing" },
        { label: "GitHub", url: "https://github.com/Virmouss" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/izzana24/" },
        { label: "WhatsApp", url: "https://wa.me/6285720460241" },
        { label: "Email", url: "mailto:izzan.alfadhil@gmail.com" },

    ],
    experiences: {
        work: [
            {
                role: "Backend Engineer Intern",
                company: "PT. Len Industri (Persero)",
                date: "September 2024 - January 2025",
                description: [
                    "Developed a user management system with multi-role permission, utilizing gRPC for high-performance, low-latency communication between available services.",
                    "Rewrite and refactored legacy backend systems to Golang, resulting in significant reduction in server resource consumption.",
                    "Excelled in a collaborative environment, efficiently synchronizing with team members and incorporating mentor feedback to achieve project goals"
                ],
                logo: "/logos/lenindustri_logo.jpg",
            },
            {
                role: "Freelance Web Developer",
                company: "LBBP LIA Metro Bandung",
                date: "March 2023 - April 2023",
                description: [
                    "Developed a comprehensive Quiz/Exam system using Laravel for the backend",
                    "Developed a secure REST API to manage user authentication, question banks, and automated scoring.",
                    "Managed the complete project lifecycle of a new website, from initial development and deployment to post-launch optimization, culminating in Top 5 visibility on Google SERPs."
                ],
                logo: "/logos/lia_logo.jpg",
            },
        ],
        education: [
            {
                role: "Bachelor of Computer Engineering",
                company: "Universitas Pendidikan Indonesia",
                date: "2021 - 2025",
                description: [
                    "Graduated with honors.",
                    "Focused on Intelligent Devices",
                    "Achieved a high distinction (A-) for a final thesis project involving the design and development of an application to estimate palm oil plantation productivity using YOLOv8 and UAV drone imagery"

                ],
                logo: "logos/universitaspendidikanindonesia_upi_logo.jpg",
                links: [{ url: "https://repository.upi.edu/137537/", label: "Thesis" }, { url: "https://drive.google.com/file/d/1m5GcENt3110inDaUBeTqK84jqFy8LMLD/view?usp=sharing", label: "Bachelor's Degree" }],
            },
            {
                role: "Machine Learning Cohort",
                company: "Bangkit Academy by Google",
                date: "February 2024 - July 2024",
                description: [
                    "Completed a 6-month program focused on Machine Learning, Deep Learning, and MLOps.",
                    "Gained hands-on experience in building and deploying ML models using TensorFlow, PyTorch, and Google Cloud AI Platform.",
                    "Collaborated in a team of 3 to develop an end-to-end ML solution for a real-world business problem, culminating in a Capstone Project presented to industry experts."
                ],
                logo: "/logos/bangkit_academy_logo.jpg",
                links: [{ url: "https://drive.google.com/file/d/1x_Uh4T3-no-B4vVDWSLP3FlOwAp4Uonu/view?usp=sharing", label: "Certificate" }],
            },
        ],
    },
    projects: [
        {
            title: "PLEPS",
            description: "For my final year project I built PLEPS. PLEPS stands for “Program Lunak Estimasi Produktivitas Sawit”. it’s a software to calculate and estimate productivity of oil plantation. Developed a machine learning model to detect palm oil trees from UAV aerial images of palm oil plantation. The machine learning model was developed using transfer learning from YOLOv8 models.",
            link: "https://github.com/Virmouss/PLEPS",
            tags: ["python", "pytorch", "machine learning", "deep learning"],
            images: ["/projects/anubis-1.png"],
        },
        {
            title: "PoE 2 White Base",
            description: "Built a specialized market analytics tool for the Path of Exile 2 community. The platform streamlines the valuation process for highly specific item sets by leveraging official trade APIs to aggregate, filter, and analyze market data, significantly reducing the manual effort required for price discovery.",
            link: "https://poe2-whitebase.pages.dev/",
            tags: ["next.js", "typescript", "tailwindcss", "public API"],
            images: ["/projects/poe2-wb.png"],
        },
    ],

    blogs: [
        {
            title: "Implementing gRPC and PostgreSQL in GO",
            date: "20 November 2024",
            link: "https://medium.com/@izzan.alfadhil/implementing-grpc-and-postgresql-in-go-ae737dc51218",
        },
        {
            title: "Writing Unit Test In GO gRPC",
            date: "20 November 2024",
            link: "https://medium.com/@izzan.alfadhil/writing-unit-test-in-go-grpc-1ce28f425e69",
        },
        {
            title: "Dockerize a GO Project with Envoy",
            date: "20 November 2024",
            link: "https://medium.com/@izzan.alfadhil/dockerize-a-go-project-with-envoy-96ab177da4f5",
        },
    ],
    certifications: [
        {
            title: "DeepLearning.AI Machine Learning Specialization",
            date: "April 2024",
            link: "https://www.coursera.org/account/accomplishments/specialization/GC924APKT2UV",
        },
        {
            title: "DeepLearning.AI TensorFlow: Advanced Techniques Specialization",
            date: "May 2024",
            link: "https://www.coursera.org/account/accomplishments/specialization/RXNVK8U7CY2M",
        },
        {
            title: "DeepLearning.AI TensorFlow: Data and Deployment Specialization",
            date: "April 2024",
            link: "https://www.coursera.org/account/accomplishments/specialization/WWH8X4USF5CK",
        },
        {
            title: "DeepLearning.AI TensorFlow Developer Specialization",
            date: "April 2024",
            link: "https://www.coursera.org/account/accomplishments/specialization/NY7CNU58N5N8",
        },
        {
            title: "DeepLearning.AI Mathematics for Machine Learning Specialization",
            date: "March 2024",
            link: "https://www.coursera.org/account/accomplishments/specialization/8M77PGDY57UU",
        },
        {
            title: "Google Crash Course on Python",
            date: "February 2024",
            link: "https://www.coursera.org/account/accomplishments/verify/SP25Q6Z6P3FZ",
        },
        {
            title: "Google Introduction to Git and GitHub",
            date: "February 2024",
            link: "https://www.coursera.org/account/accomplishments/verify/RU86KB9CTPSK",
        },

    ]
};
