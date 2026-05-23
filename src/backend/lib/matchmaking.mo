import Types "../types/matchmaking";
import Common "../types/common";
import List "mo:core/List";
import Set "mo:core/Set";
import Time "mo:core/Time";

module {
  let allProfiles : [Types.Profile] = [
    {
      id = 1;
      name = "Priya Sharma";
      role = "Co-founder & CEO";
      company = "EduSpark";
      sector = "EdTech";
      location = "New Delhi";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaSharma";
      bio = "Building India's largest personalized learning platform. IIT Delhi grad. Previously at Byju's. Passionate about making quality education accessible to every child in Bharat.";
      skills = ["Product Management", "EdTech", "Curriculum Design", "Fundraising"];
      lookingFor = "Technical co-founder, Series A investors, EdTech advisors";
    },
    {
      id = 2;
      name = "Rohit Bansal";
      role = "Venture Partner";
      company = "Nexus Venture Partners";
      sector = "Venture Capital";
      location = "Mumbai, Maharashtra";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=RohitBansal";
      bio = "Investing in seed to Series B startups across FinTech, AgriTech, and SaaS. 12+ years in VC. Portfolio includes 3 unicorns. Always looking for mission-driven founders solving Bharat problems.";
      skills = ["Investment Analysis", "Portfolio Management", "FinTech", "AgriTech"];
      lookingFor = "Pre-seed and seed stage founders in FinTech and AgriTech";
    },
    {
      id = 3;
      name = "Sneha Reddy";
      role = "Founder & MD";
      company = "HealthBridge";
      sector = "HealthTech";
      location = "Hyderabad, Telangana";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaReddy";
      bio = "MBBS + MBA. Building integrated digital healthcare for underserved India. Covered 18 states in 2 years. Featured in Forbes 30 Under 30 Asia. On a mission to make healthcare accessible and affordable.";
      skills = ["Healthcare", "Operations", "B2G Sales", "Public Health"];
      lookingFor = "Strategic partnerships, Series B investors, health policy advisors";
    },
    {
      id = 4;
      name = "Karan Malhotra";
      role = "CTO & Co-founder";
      company = "LogiSwift";
      sector = "Logistics & Supply Chain";
      location = "Pune, Maharashtra";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=KaranMalhotra";
      bio = "Ex-Flipkart engineering lead. Building AI-powered last-mile logistics for e-commerce. Reduced delivery costs by 35% for 200+ brands. IIT Roorkee CS grad. Nerd who loves distributed systems.";
      skills = ["System Architecture", "Machine Learning", "Logistics", "Golang", "Kubernetes"];
      lookingFor = "Enterprise clients, logistics network partners, ML engineers";
    },
    {
      id = 5;
      name = "Divya Pillai";
      role = "Founder & CEO";
      company = "GreenCart";
      sector = "Sustainable Commerce";
      location = "Bangalore, Karnataka";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=DivyaPillai";
      bio = "Building India's most trusted sustainable products marketplace. Harvard MBA. Quit McKinsey to build GreenCart. Hit ₹50Cr ARR in 3 years. On a mission to make sustainable living mainstream in India.";
      skills = ["E-commerce", "Brand Building", "Sustainability", "Supply Chain", "D2C"];
      lookingFor = "Sustainable brands to onboard, logistics partners, Series B lead investors";
    },
    {
      id = 6;
      name = "Amit Agarwal";
      role = "Angel Investor & Mentor";
      company = "Independent";
      sector = "Angel Investing";
      location = "Bangalore, Karnataka";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=AmitAgarwal";
      bio = "Exited 2 startups (acquired by Zomato and Ola). Now mentoring and investing in early-stage founders. 40+ investments across FinTech, SaaS, and Consumer. Cheque size: $25K–$200K. I back people, not just ideas.";
      skills = ["Startup Mentoring", "Go-to-Market", "Product-Market Fit", "M&A"];
      lookingFor = "Pre-seed founders with strong domain expertise and hustle";
    },
    {
      id = 7;
      name = "Neha Saxena";
      role = "Co-founder & CEO";
      company = "LegalEasy";
      sector = "LegalTech";
      location = "Mumbai, Maharashtra";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=NehaSaxena";
      bio = "Lawyer turned entrepreneur. Making legal services affordable for India's 63 million MSMEs. NLS Bangalore grad. Closed seed round of $1.2M. Looking for passionate builders to join the team.";
      skills = ["Legal Tech", "AI/ML Applications", "MSME", "Contract Law", "SaaS"];
      lookingFor = "Full-stack developers, legal tech engineers, Series A investors";
    },
    {
      id = 8;
      name = "Vikram Nair";
      role = "Founder & CEO";
      company = "DriveSync";
      sector = "EV & Clean Tech";
      location = "Bangalore, Karnataka";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=VikramNair";
      bio = "Ex-Tesla India. Building IoT fleet management for electric vehicles. BITS Pilani grad. Tracking 12,000+ EVs. Passionate about accelerating India's transition to clean mobility. Climate tech is my calling.";
      skills = ["IoT", "Fleet Management", "EV Technology", "Hardware + Software", "CleanTech"];
      lookingFor = "EV fleet operators, logistics companies, CleanTech investors";
    },
    {
      id = 9;
      name = "Pooja Iyer";
      role = "Founder (Stealth)";
      company = "InsurTech Venture";
      sector = "InsurTech";
      location = "Pune, Maharashtra";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=PoojaIyer";
      bio = "4 years at Razorpay as Product Lead. Now building in InsurTech. India has 1.4B people but only 4% insurance penetration — this gap represents the biggest opportunity in financial services. IIM Ahmedabad, BITS Goa.";
      skills = ["Product Strategy", "FinTech", "InsurTech", "B2C Growth", "Payments"];
      lookingFor = "Technical co-founder, angel investors, insurance domain advisors";
    },
    {
      id = 10;
      name = "Rahul Gupta";
      role = "Founder & CTO";
      company = "DataNest AI";
      sector = "B2B SaaS / AI";
      location = "Hyderabad, Telangana";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=RahulGupta";
      bio = "Ex-Google Brain. Building AI data infrastructure for Indian enterprises. IIT Madras + Stanford CS. Our platform helps Fortune 500 companies in India manage and activate their data assets. Series A: $4M raised.";
      skills = ["Artificial Intelligence", "Data Engineering", "Machine Learning", "Python", "Enterprise Sales"];
      lookingFor = "Enterprise clients, data science talent, Series B investors";
    },
    {
      id = 11;
      name = "Ananya Singh";
      role = "Co-founder & CEO";
      company = "KisanHub";
      sector = "AgriTech";
      location = "Jaipur, Rajasthan";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=AnanyaSingh";
      bio = "Farmer's daughter turned agri-entrepreneur. Building direct-to-consumer platform connecting 50,000+ farmers to urban markets. Eliminating middlemen. Increasing farmer income by 40%. XLRI Jamshedpur grad.";
      skills = ["AgriTech", "Supply Chain", "Rural Marketing", "Community Building", "Impact Investing"];
      lookingFor = "Logistics partners, urban retail chains, impact investors";
    },
    {
      id = 12;
      name = "Siddharth Rao";
      role = "Senior Product Manager";
      company = "CRED";
      sector = "FinTech";
      location = "Bangalore, Karnataka";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=SiddharthRao";
      bio = "5 years at CRED building credit products for premium Indians. IIT Kharagpur + IIM Calcutta. Planning to start up in the credit infrastructure space in 2025. Passionate about building trust in financial products.";
      skills = ["Credit Products", "FinTech", "User Research", "A/B Testing", "Growth Hacking"];
      lookingFor = "Potential co-founders, early stage mentors, FinTech network";
    },
    {
      id = 13;
      name = "Meera Joshi";
      role = "Partner";
      company = "Lightspeed India";
      sector = "Venture Capital";
      location = "Mumbai, Maharashtra";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=MeeraJoshi";
      bio = "Leading Lightspeed India's consumer and HealthTech investments. Previously at Sequoia Capital. 15+ investments. 2 unicorns. Passionate about founders who are changing India's healthcare story. IIM Bangalore.";
      skills = ["Venture Capital", "HealthTech", "Consumer Tech", "Board Management", "Portfolio Support"];
      lookingFor = "Series A HealthTech and consumer tech founders in India";
    },
    {
      id = 14;
      name = "Deepak Verma";
      role = "Freelance UI/UX Designer";
      company = "Independent";
      sector = "Design & Creative";
      location = "Chennai, Tamil Nadu";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=DeepakVerma";
      bio = "Designed products used by 10M+ Indians. Ex-Swiggy Design Lead. Now freelancing for top startups. Specialize in mobile-first products for India's next billion users. NID Ahmedabad graduate. Available for 2-3 projects/month.";
      skills = ["UI/UX Design", "Figma", "Design Systems", "User Research", "Mobile Design"];
      lookingFor = "Startup clients needing design sprints, product redesigns, design systems";
    },
    {
      id = 15;
      name = "Ravi Shankar";
      role = "Co-founder & CEO";
      company = "CloudOps India";
      sector = "B2B SaaS / DevOps";
      location = "Bangalore, Karnataka";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=RaviShankar";
      bio = "Ex-AWS India Solutions Architect. Building DevOps automation for Indian SMEs. Helping companies reduce cloud bills by 40-60%. IIT Bombay. Bootstrapped to ₹2Cr ARR. Now raising seed round. Dog parent 🐕";
      skills = ["DevOps", "AWS", "Kubernetes", "Cloud Architecture", "Enterprise Sales"];
      lookingFor = "SME/MSME clients, seed investors, DevOps engineers";
    },
  ];

  public func getMatchProfiles(rejected : Set.Set<Common.ProfileId>) : [Types.Profile] {
    allProfiles.filter(func(p) { not rejected.contains(Nat.compare, p.id) });
  };

  public func getMatches(matches : List.List<Types.Match>) : [Types.Match] {
    matches.toArray();
  };

  public func addMatch(matches : List.List<Types.Match>, profileId : Common.ProfileId) : () {
    let profileOpt = allProfiles.find(func(p) { p.id == profileId });
    switch (profileOpt) {
      case (?profile) {
        let alreadyMatched = matches.find(func(m) { m.profileId == profileId });
        switch (alreadyMatched) {
          case (?_) {};
          case null {
            matches.add({
              profileId = profile.id;
              name = profile.name;
              role = profile.role;
              company = profile.company;
              sector = profile.sector;
              avatar = profile.avatar;
              matchedAt = Time.now();
            });
          };
        };
      };
      case null {};
    };
  };

  public func rejectProfile(rejected : Set.Set<Common.ProfileId>, profileId : Common.ProfileId) : () {
    rejected.add(Nat.compare, profileId);
  };
};
