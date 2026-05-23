import Types "../types/events";

module {
  public func getEvents() : [Types.Event] {
    [
      {
        id = "evt-1";
        title = "TechSparks 2024 – India's Largest Startup Summit";
        organizer = "YourStory Media";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=YourStory&backgroundColor=0099FF";
        date = "2024-11-15";
        time = "09:00 AM";
        location = "Bangalore International Exhibition Centre, Bengaluru";
        isOnline = false;
        category = "Summit";
        description = "TechSparks is India's most influential tech and startup event, bringing together 3,000+ founders, investors, and ecosystem builders. This year's theme: 'India@100 – Building Global Giants'. Keynotes from unicorn founders, VC panels, startup pitches, and networking dinners. Register early — last year sold out in 2 days!";
        attendees = 2847;
        maxAttendees = 3000;
        price = "₹4,999";
        isRSVPed = false;
        tags = ["Startup", "Networking", "Investors", "VC", "Innovation"];
      },
      {
        id = "evt-2";
        title = "HackIndia 2024 – National Hackathon";
        organizer = "HackIndia Foundation";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=HackIndia&backgroundColor=7C3AED";
        date = "2024-10-25";
        time = "10:00 AM";
        location = "IIT Delhi, New Delhi";
        isOnline = false;
        category = "Hackathon";
        description = "48-hour national hackathon with ₹50L in prizes! Build solutions for FinTech, AgriTech, HealthTech, or CleanTech. Open to students and professionals. Top 3 teams get investor introductions and startup incubation support. Pre-register your team of 2–4 now. Meals, accommodation, and swag included.";
        attendees = 1240;
        maxAttendees = 1500;
        price = "Free";
        isRSVPed = true;
        tags = ["Hackathon", "Students", "Prizes", "FinTech", "AgriTech"];
      },
      {
        id = "evt-3";
        title = "Founder's Fireside – FinTech Founders Circle";
        organizer = "INQXN Community";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=INQXN&backgroundColor=00C9A7";
        date = "2024-10-18";
        time = "07:00 PM";
        location = "Online – Zoom";
        isOnline = true;
        category = "Networking";
        description = "An intimate monthly gathering of FinTech founders building for India. This month we're hosting Arjun Mehta (PayFlow) and Kavita Iyer (CreditSaathi) for an honest conversation about building in regulated markets, RBI compliance nightmares, and how to navigate India's complex payment stack. Max 50 attendees for quality discussion.";
        attendees = 38;
        maxAttendees = 50;
        price = "Free";
        isRSVPed = false;
        tags = ["FinTech", "Founders", "Networking", "Online", "RBI"];
      },
      {
        id = "evt-4";
        title = "Startup Pitch Night – Seed Round Edition";
        organizer = "Blume Ventures";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=Blume&backgroundColor=F59E0B";
        date = "2024-11-05";
        time = "06:30 PM";
        location = "WeWork BKC, Mumbai";
        isOnline = false;
        category = "Pitch";
        description = "Blume Ventures hosts its quarterly pitch night for seed-stage startups. 8 curated startups get 8 minutes each to pitch to a panel of 12 VCs and 30+ angels. Sectors in focus: B2B SaaS, FinTech, and CleanTech. Winners get fast-tracked for a term sheet discussion. Apply to pitch or register to attend and network.";
        attendees = 187;
        maxAttendees = 200;
        price = "₹500";
        isRSVPed = false;
        tags = ["Pitch", "Seed Funding", "VCs", "Angels", "B2B SaaS"];
      },
      {
        id = "evt-5";
        title = "Design Thinking Workshop for Startup Founders";
        organizer = "IDEO India";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=IDEO&backgroundColor=EC4899";
        date = "2024-10-30";
        time = "10:00 AM";
        location = "91springboard, Koramangala, Bengaluru";
        isOnline = false;
        category = "Workshop";
        description = "A full-day hands-on workshop on applying design thinking to your startup challenges. Led by IDEO India's senior designers, you'll work through real problems: user research methods, rapid prototyping, and building MVPs that users love. Limited to 30 participants for an intensive experience. Lunch and materials included.";
        attendees = 24;
        maxAttendees = 30;
        price = "₹2,999";
        isRSVPed = true;
        tags = ["Design Thinking", "Workshop", "UX", "MVP", "Product"];
      },
      {
        id = "evt-6";
        title = "India Internet Day 2024";
        organizer = "IAMAI";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=IAMAI&backgroundColor=10B981";
        date = "2024-12-03";
        time = "09:30 AM";
        location = "Hotel Taj Palace, New Delhi";
        isOnline = false;
        category = "Summit";
        description = "India Internet Day is the flagship event of IAMAI, bringing together 1,500+ leaders from tech, telecom, government, and media. This year's agenda covers AI regulation, Digital India 2.0, the UPI global expansion, and India's gaming boom. Mandatory attendance for anyone building in the Indian internet economy.";
        attendees = 1102;
        maxAttendees = 1500;
        price = "₹7,999";
        isRSVPed = false;
        tags = ["Internet", "Policy", "AI", "Telecom", "Digital India"];
      },
      {
        id = "evt-7";
        title = "AgriTech Connect – Farmer & Startup Meetup";
        organizer = "AgriTech Connect";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=AgriTechC&backgroundColor=84CC16";
        date = "2024-10-22";
        time = "11:00 AM";
        location = "Online – Google Meet";
        isOnline = true;
        category = "Networking";
        description = "Monthly virtual meetup connecting AgriTech startups with progressive farmers, FPOs, and agri-investors. This month: live demos from 5 startups, a panel with NABARD officials on agri-credit schemes, and open networking. Perfect for founders looking for pilot partnerships or investors scouting in the space.";
        attendees = 156;
        maxAttendees = 500;
        price = "Free";
        isRSVPed = false;
        tags = ["AgriTech", "Farmers", "NABARD", "FPO", "Agri-credit"];
      },
      {
        id = "evt-8";
        title = "Zero to One – College Startup Bootcamp";
        organizer = "IIM Ahmedabad CIIE";
        organizerAvatar = "https://api.dicebear.com/7.x/initials/svg?seed=CIIE&backgroundColor=1E293B";
        date = "2024-11-10";
        time = "09:00 AM";
        location = "IIM Ahmedabad Campus, Ahmedabad";
        isOnline = false;
        category = "Workshop";
        description = "3-day intensive bootcamp for college students who want to build their first startup. Mentored by 20+ founders and investors from CIIE's portfolio. Covers ideation, market sizing, building an MVP, fundraising 101, and pitching. Best team gets ₹5L in seed funding and IIM incubation. Open to students across India.";
        attendees = 298;
        maxAttendees = 300;
        price = "₹1,499";
        isRSVPed = false;
        tags = ["Students", "Bootcamp", "IIM", "Seed Funding", "Incubation"];
      },
    ];
  };
};
