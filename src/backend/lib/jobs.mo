import Types "../types/jobs";

module {
  public func getJobs() : [Types.JobListing] {
    [
      {
        id = "job-1";
        title = "Senior Backend Engineer";
        company = "PayFlow";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=PayFlow&backgroundColor=0099FF";
        location = "Bengaluru, Karnataka";
        jobType = "Full-time";
        salary = "₹25–40 LPA";
        skills = ["Node.js", "TypeScript", "PostgreSQL", "Redis", "AWS"];
        description = "Join PayFlow's core backend team to build India's most scalable payments infrastructure. You'll design APIs handling 10M+ daily transactions, work on fraud detection, and integrate with UPI, BNPL, and NEFT rails. We're growing at 15% MoM and need a strong engineer to help us scale to 100M SMBs.";
        postedAt = 1714000000000000000;
        applicants = 47;
        isRemote = false;
        sector = "FinTech";
      },
      {
        id = "job-2";
        title = "Full Stack Developer";
        company = "Meshwork Labs";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=Meshwork&backgroundColor=7C3AED";
        location = "Mumbai, Maharashtra";
        jobType = "Full-time";
        salary = "₹18–28 LPA";
        skills = ["React", "Python", "Django", "GraphQL", "Docker"];
        description = "Meshwork Labs is building the future of B2B SaaS for Indian manufacturing. As a Full Stack Developer, you'll work on our core product used by 500+ factories across India. You'll own features end-to-end, from design to deployment. Strong problem-solving and product intuition required.";
        postedAt = 1713900000000000000;
        applicants = 31;
        isRemote = true;
        sector = "B2B SaaS";
      },
      {
        id = "job-3";
        title = "Product Manager – Growth";
        company = "HealthStack";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=HealthStack&backgroundColor=00C9A7";
        location = "Hyderabad, Telangana";
        jobType = "Full-time";
        salary = "₹20–32 LPA";
        skills = ["Product Strategy", "SQL", "A/B Testing", "User Research", "Figma"];
        description = "HealthStack digitizes healthcare delivery for Tier 2/3 India. We're looking for a Growth PM to own our patient acquisition and retention metrics. You'll run experiments, work closely with engineering and marketing, and be responsible for growing our DAU from 50K to 500K in 12 months.";
        postedAt = 1713800000000000000;
        applicants = 62;
        isRemote = false;
        sector = "HealthTech";
      },
      {
        id = "job-4";
        title = "ML Engineer – Recommendation Systems";
        company = "EdTech India";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=EdTechIndia&backgroundColor=F59E0B";
        location = "Pune, Maharashtra";
        jobType = "Full-time";
        salary = "₹22–35 LPA";
        skills = ["Python", "TensorFlow", "Spark", "Kafka", "Airflow"];
        description = "EdTech India serves 2M+ students with personalized learning paths. We're building next-gen recommendation systems that adapt to each student's learning style. You'll work on large-scale ML pipelines, real-time inference, and model monitoring. Experience with recommendation systems or NLP is a big plus.";
        postedAt = 1713700000000000000;
        applicants = 89;
        isRemote = true;
        sector = "EdTech";
      },
      {
        id = "job-5";
        title = "Business Development Manager";
        company = "GreenEnergy Solutions";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=GreenEnergy&backgroundColor=10B981";
        location = "Delhi NCR";
        jobType = "Full-time";
        salary = "₹15–22 LPA + equity";
        skills = ["B2B Sales", "Renewable Energy", "CRM", "Negotiation", "Excel"];
        description = "GreenEnergy Solutions is making solar accessible to Indian SMBs through innovative financing. As BDM, you'll own enterprise sales in Delhi NCR, build partnerships with real estate developers, and help us hit our ₹100Cr ARR target. Strong network in real estate or manufacturing is a huge plus.";
        postedAt = 1713600000000000000;
        applicants = 24;
        isRemote = false;
        sector = "CleanTech";
      },
      {
        id = "job-6";
        title = "iOS Developer";
        company = "AgriTech Connect";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=AgriTech&backgroundColor=84CC16";
        location = "Remote – India";
        jobType = "Contract";
        salary = "₹80–120k/month";
        skills = ["Swift", "SwiftUI", "Core Data", "REST APIs", "Offline-first"];
        description = "AgriTech Connect helps 300K+ farmers sell produce directly to buyers. We need an iOS developer to build an offline-first app that works in low-connectivity rural areas. You'll work on innovative UX patterns for users with limited smartphone experience. Proficiency in Hindi or a regional language is a bonus.";
        postedAt = 1713500000000000000;
        applicants = 18;
        isRemote = true;
        sector = "AgriTech";
      },
      {
        id = "job-7";
        title = "Design Lead – Consumer Product";
        company = "FinovateIN";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=FinovateIN&backgroundColor=EC4899";
        location = "Bengaluru, Karnataka";
        jobType = "Full-time";
        salary = "₹18–28 LPA + 0.1% equity";
        skills = ["Figma", "Design Systems", "User Research", "Prototyping", "Motion Design"];
        description = "FinovateIN is building India's first micro-investment platform for Gen Z. We obsess over design and need a Design Lead who thinks in systems and loves delightful micro-interactions. You'll own the entire design function, work directly with the founders, and shape how 10M young Indians experience personal finance.";
        postedAt = 1713400000000000000;
        applicants = 55;
        isRemote = false;
        sector = "FinTech";
      },
      {
        id = "job-8";
        title = "DevOps Engineer";
        company = "SpaceX India Startup";
        companyLogo = "https://api.dicebear.com/7.x/initials/svg?seed=SpaceXIndia&backgroundColor=1E293B";
        location = "Chennai, Tamil Nadu";
        jobType = "Internship";
        salary = "₹50k/month stipend";
        skills = ["Kubernetes", "Terraform", "GCP", "CI/CD", "Go"];
        description = "SpaceX India is a deep-tech startup building satellite ground systems software for LEO constellations. As a DevOps intern, you'll work on our Kubernetes infrastructure, build CI/CD pipelines, and help us achieve 99.99% uptime for mission-critical systems. This is a rare opportunity to work on space-grade software in India.";
        postedAt = 1713300000000000000;
        applicants = 120;
        isRemote = false;
        sector = "DeepTech";
      },
    ];
  };
};
