import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Seed Demo User
  await prisma.user.upsert({
    where: { id: 1n },
    update: {},
    create: {
      id: 1n,
      name: "Arjun Sharma",
      bio: "Serial entrepreneur & angel investor. Building the future of Indian startups.",
      avatar: "AS",
      role: "Founder & CEO",
      company: "PayFlow India",
      sector: "FinTech",
      location: "Bengaluru, India",
      isVerified: true,
      earnings: 125000n,
      skills: JSON.stringify(["Product Strategy", "Fundraising", "Growth Hacking", "AI/ML"]),
    },
  });

  // 2. Seed Wallet Transactions
  const seedTransactions = [
    {
      id: 1n,
      userId: 1n,
      txType: "earning",
      amount: 18200n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 1),
      description: "Advisory session — Priya Sharma",
    },
    {
      id: 2n,
      userId: 1n,
      txType: "topup",
      amount: 50000n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 3),
      description: "Wallet top-up via UPI",
    },
    {
      id: 3n,
      userId: 1n,
      txType: "earning",
      amount: 12500n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 5),
      description: "Collab Hub milestone payout",
    },
    {
      id: 4n,
      userId: 1n,
      txType: "withdrawal",
      amount: 30000n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 8),
      description: "Withdrawal to SBI xxxxxxx4521",
    },
    {
      id: 5n,
      userId: 1n,
      txType: "earning",
      amount: 8400n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 10),
      description: "Know-How course revenue share",
    },
    {
      id: 6n,
      userId: 1n,
      txType: "topup",
      amount: 20000n,
      status: "completed",
      timestamp: BigInt(Date.now() - 86400000 * 14),
      description: "Wallet top-up via Razorpay",
    },
    {
      id: 7n,
      userId: 1n,
      txType: "withdrawal",
      amount: 10000n,
      status: "pending",
      timestamp: BigInt(Date.now() - 86400000 * 1),
      description: "Withdrawal to HDFC xxxxxxx7823",
    },
  ];

  for (const tx of seedTransactions) {
    await prisma.walletTransaction.upsert({
      where: { id: tx.id },
      update: {},
      create: tx,
    });
  }

  // 3. Seed Profiles (dating/networking suggestions)
  const seedProfiles = [
    {
      id: 10n,
      name: "Riya Kapoor",
      role: "Co-Founder",
      bio: "Building India's first AI-powered legal tech platform. Ex-McKinsey. Looking for technical co-founders.",
      sector: "LegalTech",
      company: "LexAI",
      lookingFor: "Technical Co-founder",
      skills: JSON.stringify(["Business Strategy", "Legal", "AI/ML"]),
      location: "Mumbai, India",
      avatar: "RK",
    },
    {
      id: 11n,
      name: "Dev Anand",
      role: "CTO",
      bio: "Full-stack engineer with 8 years exp. Built 3 products from 0 to 1M users. Seeking mission-driven startups.",
      sector: "SaaS",
      company: "TechVentures",
      lookingFor: "Founding Engineer Role",
      skills: JSON.stringify(["React", "Node.js", "AWS", "System Design"]),
      location: "Hyderabad, India",
      avatar: "DA",
    },
    {
      id: 12n,
      name: "Ananya Singh",
      role: "Investor",
      bio: "Angel investor with portfolio of 15+ startups. Focus on EdTech, HealthTech & ClimaTech. Tickets: ₹25L-₹2Cr.",
      sector: "EdTech",
      company: "Singh Ventures",
      lookingFor: "Early-stage Investments",
      skills: JSON.stringify(["Due Diligence", "Mentoring", "Network"]),
      location: "Delhi, India",
      avatar: "AS",
    },
  ];

  for (const prof of seedProfiles) {
    await prisma.profile.upsert({
      where: { id: prof.id },
      update: {},
      create: prof,
    });
  }

  // 4. Seed Swiped Matches
  const seedMatches = [
    {
      id: 1,
      profileId: 20n,
      name: "Karan Malhotra",
      role: "Growth Lead",
      sector: "D2C",
      company: "BoldBrands",
      avatar: "KM",
      matchedAt: BigInt(Date.now() - 86400000),
    },
    {
      id: 2,
      profileId: 21n,
      name: "Sneha Reddy",
      role: "Product Manager",
      sector: "HealthTech",
      company: "MedEase",
      avatar: "SR",
      matchedAt: BigInt(Date.now() - 172800000),
    },
  ];

  for (const match of seedMatches) {
    await prisma.match.upsert({
      where: { id: match.id },
      update: {},
      create: match,
    });
  }

  // 5. Seed Conversations & Messages
  const seedConversations = [
    {
      id: 1n,
      participantName: "Karan Malhotra",
      participantRole: "Growth Lead @ BoldBrands",
      participantAvatar: "KM",
      lastMessage: "Would love to connect and discuss the D2C strategy!",
      lastMessageTime: BigInt(Date.now() - 1800000),
      unreadCount: 2n,
    },
    {
      id: 2n,
      participantName: "Sneha Reddy",
      participantRole: "PM @ MedEase",
      participantAvatar: "SR",
      lastMessage: "Let's schedule a call this week?",
      lastMessageTime: BigInt(Date.now() - 86400000),
      unreadCount: 0n,
    },
    {
      id: 3n,
      participantName: "Riya Kapoor",
      participantRole: "Co-Founder @ LexAI",
      participantAvatar: "RK",
      lastMessage: "Would love to explore a potential collaboration!",
      lastMessageTime: BigInt(Date.now() - 240000000),
      unreadCount: 1n,
    },
  ];

  for (const conv of seedConversations) {
    await prisma.conversation.upsert({
      where: { id: conv.id },
      update: {},
      create: conv,
    });
  }

  const seedMessages = [
    {
      id: 1n,
      conversationId: 1n,
      senderId: 20n,
      senderName: "Karan Malhotra",
      text: "Hey! Saw your profile on INQXN. Love what you're building at PayFlow!",
      timestamp: BigInt(Date.now() - 3600000),
      isOwn: false,
    },
    {
      id: 2n,
      conversationId: 1n,
      senderId: 1n,
      senderName: "Arjun Sharma",
      text: "Thanks Karan! Always exciting to connect with growth-focused people.",
      timestamp: BigInt(Date.now() - 3000000),
      isOwn: true,
    },
    {
      id: 3n,
      conversationId: 1n,
      senderId: 20n,
      senderName: "Karan Malhotra",
      text: "Would love to connect and discuss the D2C strategy!",
      timestamp: BigInt(Date.now() - 1800000),
      isOwn: false,
    },
    {
      id: 4n,
      conversationId: 2n,
      senderId: 21n,
      senderName: "Sneha Reddy",
      text: "Hi! I'm working on a HealthTech product and would love your input on payment integrations.",
      timestamp: BigInt(Date.now() - 172800000),
      isOwn: false,
    },
    {
      id: 5n,
      conversationId: 2n,
      senderId: 1n,
      senderName: "Arjun Sharma",
      text: "Sure! Happy to help. What kind of payment flows are you looking to implement?",
      timestamp: BigInt(Date.now() - 90000000),
      isOwn: true,
    },
    {
      id: 6n,
      conversationId: 2n,
      senderId: 21n,
      senderName: "Sneha Reddy",
      text: "Let's schedule a call this week?",
      timestamp: BigInt(Date.now() - 86400000),
      isOwn: false,
    },
    {
      id: 7n,
      conversationId: 3n,
      senderId: 22n,
      senderName: "Riya Kapoor",
      text: "Hey Arjun! Loved your talk at the Bengaluru Startup Summit.",
      timestamp: BigInt(Date.now() - 259200000),
      isOwn: false,
    },
    {
      id: 8n,
      conversationId: 3n,
      senderId: 1n,
      senderName: "Arjun Sharma",
      text: "Thank you Riya! Your LegalTech vision is truly ahead of its time.",
      timestamp: BigInt(Date.now() - 250000000),
      isOwn: true,
    },
    {
      id: 9n,
      conversationId: 3n,
      senderId: 22n,
      senderName: "Riya Kapoor",
      text: "Would love to explore a potential collaboration on compliance-as-a-service!",
      timestamp: BigInt(Date.now() - 240000000),
      isOwn: false,
    },
  ];

  for (const msg of seedMessages) {
    await prisma.message.upsert({
      where: { id: msg.id },
      update: {},
      create: msg,
    });
  }

  // 6. Seed App Modules
  const seedModules = [
    {
      id: 1n,
      name: "Know-How Marketplace",
      description: "Buy & sell expert knowledge. Book 1:1 sessions with industry veterans.",
      icon: "🎓",
      category: "Learning",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 2n,
      name: "Jobs & Gigs",
      description: "Find startup roles, freelance gigs, and co-founder opportunities.",
      icon: "💼",
      category: "Career",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 3n,
      name: "Events & Meetups",
      description: "Attend and host startup events, pitch competitions, and networking nights.",
      icon: "🎪",
      category: "Community",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 4n,
      name: "Fundraiser Hub",
      description: "Connect with angel investors, VCs, and raise your next round.",
      icon: "💰",
      category: "Finance",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 5n,
      name: "Boardroom",
      description: "Virtual board meetings, advisory sessions, and governance tools.",
      icon: "🏛️",
      category: "Leadership",
      isActive: false,
      comingSoon: true,
    },
    {
      id: 6n,
      name: "Collab Hub",
      description: "Find project collaborators, form teams, and build together.",
      icon: "🤝",
      category: "Collaboration",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 7n,
      name: "Insights & Analytics",
      description: "AI-powered market research, trend analysis, and competitive intelligence.",
      icon: "📊",
      category: "Intelligence",
      isActive: false,
      comingSoon: true,
    },
    {
      id: 8n,
      name: "Marketplace",
      description: "Buy and sell startup assets, tools, templates, and digital products.",
      icon: "🛒",
      category: "Commerce",
      isActive: true,
      comingSoon: false,
    },
    {
      id: 9n,
      name: "Equity Exchange",
      description: "List equity, find co-founders with skin in the game, and manage cap tables.",
      icon: "📈",
      category: "Finance",
      isActive: false,
      comingSoon: true,
    },
    {
      id: 10n,
      name: "Advisory Network",
      description: "Access seasoned advisors for mentorship, intros, and strategic guidance.",
      icon: "🧭",
      category: "Mentorship",
      isActive: true,
      comingSoon: false,
    },
  ];

  for (const mod of seedModules) {
    await prisma.appModule.upsert({
      where: { id: mod.id },
      update: {},
      create: mod,
    });
  }

  // 7. Seed Jobs
  const seedJobs = [
    {
      id: "job-1",
      title: "Senior Backend Engineer",
      company: "PayFlow India",
      companyLogo: "PF",
      location: "Bengaluru, India",
      jobType: "Full-time",
      salary: "₹18–28L / yr",
      skills: JSON.stringify(["Node.js", "PostgreSQL", "AWS", "Microservices", "Redis"]),
      description: "Join our core payments team to build infrastructure powering 10M+ daily transactions.",
      postedAt: BigInt(Date.now() - 2 * 86400000),
      applicants: 47n,
      isRemote: true,
      sector: "FinTech",
    },
    {
      id: "job-2",
      title: "Product Designer",
      company: "Meshwork Labs",
      companyLogo: "ML",
      location: "Mumbai, India",
      jobType: "Full-time",
      salary: "₹12–18L / yr",
      skills: JSON.stringify(["Figma", "Design Systems", "User Research", "Prototyping", "B2B SaaS"]),
      description: "Shape the visual identity of a fast-growing B2B SaaS platform.",
      postedAt: BigInt(Date.now() - 86400000),
      applicants: 31n,
      isRemote: false,
      sector: "B2B SaaS",
    },
    {
      id: "job-3",
      title: "Full Stack Developer",
      company: "HealthStack",
      companyLogo: "HS",
      location: "Hyderabad, India",
      jobType: "Full-time",
      salary: "₹15–22L / yr",
      skills: JSON.stringify(["React", "Python", "Django", "Docker", "FHIR"]),
      description: "Help build the digital health backbone of India.",
      postedAt: BigInt(Date.now() - 3 * 86400000),
      applicants: 58n,
      isRemote: true,
      sector: "HealthTech",
    },
  ];

  for (const job of seedJobs) {
    await prisma.jobListing.upsert({
      where: { id: job.id },
      update: {},
      create: job,
    });
  }

  // 8. Seed Events
  const seedEvents = [
    {
      id: "evt-1",
      title: "IIT Delhi Startup Summit 2025",
      organizer: "IIT Delhi E-Cell",
      organizerAvatar: "ID",
      date: "2025-03-15",
      time: "10:00 AM",
      location: "IIT Delhi Campus, New Delhi",
      isOnline: false,
      category: "Networking",
      description: "India's premier student startup summit bringing together 500+ founders, investors, and mentors.",
      attendees: 340n,
      maxAttendees: 500n,
      price: "499",
      isRSVPed: false,
      tags: JSON.stringify(["IIT", "Student Startups", "Networking"]),
    },
    {
      id: "evt-2",
      title: "Bangalore SaaS Hackathon",
      organizer: "SaaSBoomi Community",
      organizerAvatar: "SB",
      date: "2025-03-22",
      time: "9:00 AM",
      location: "Online",
      isOnline: true,
      category: "Hackathon",
      description: "48-hour hackathon to build the next generation of B2B SaaS tools. Prizes worth ₹10L+.",
      attendees: 520n,
      maxAttendees: 750n,
      price: "Free",
      isRSVPed: true,
      tags: JSON.stringify(["SaaS", "B2B", "Hackathon", "Remote"]),
    },
  ];

  for (const evt of seedEvents) {
    await prisma.event.upsert({
      where: { id: evt.id },
      update: {},
      create: evt,
    });
  }

  // 9. Seed Business Pages
  const seedPages = [
    {
      id: 1n,
      name: "PayFlow India",
      tagline: "Democratizing payments for 100M+ unbanked Indians",
      about: "PayFlow India is building next-gen payment infrastructure for the Indian market. We process 10M+ daily transactions.",
      sector: "FinTech",
      stage: "Series A",
      logoInitial: "P",
      logoColor: "linear-gradient(135deg, #00C9A7, #3B82F6)",
      coverGradient: "linear-gradient(135deg, #0A2342 0%, #1E3A5F 100%)",
      followerCount: 4820n,
      isFollowing: true,
      isOwner: true,
      website: "https://payflow.in",
      location: "Bengaluru, India",
      foundedYear: 2020,
      teamSize: "201-500",
      funding: "₹200Cr Series B",
      mission: "Build the payment rails that power India's digital economy.",
      verified: true,
      createdAt: BigInt(Date.now() - 30 * 86400000),
    },
    {
      id: 2n,
      name: "HealthStack India",
      tagline: "Building the digital health backbone of India",
      about: "HealthStack provides FHIR-compliant health data infrastructure for hospitals and clinics.",
      sector: "HealthTech",
      stage: "Seed",
      logoInitial: "H",
      logoColor: "linear-gradient(135deg, #10B981, #059669)",
      coverGradient: "linear-gradient(135deg, #064E3B 0%, #065F46 100%)",
      followerCount: 2310n,
      isFollowing: false,
      isOwner: false,
      website: "https://healthstack.in",
      location: "Hyderabad, India",
      foundedYear: 2021,
      teamSize: "51-200",
      funding: "₹28Cr Series A",
      mission: "Quality healthcare for every Indian, regardless of geography.",
      verified: true,
      createdAt: BigInt(Date.now() - 60 * 86400000),
    },
  ];

  for (const page of seedPages) {
    await prisma.businessPage.upsert({
      where: { id: page.id },
      update: {},
      create: page,
    });
  }

  // 10. Seed Posts & PostReactions
  const seedPosts = [
    {
      id: 1n,
      authorId: 1n,
      authorName: "Arjun Sharma",
      authorRole: "Founder & CEO",
      authorAvatar: "AS",
      text: "🚀 Excited to announce PayFlow India just closed our Series A! ₹50Cr to democratize payments for 100M+ unbanked Indians. Grateful to our investors and team. #StartupIndia #FinTech #SeriesA",
      likes: 248n,
      tags: JSON.stringify(["StartupIndia", "FinTech", "SeriesA"]),
      timestamp: BigInt(Date.now() - 3600000),
    },
    {
      id: 2n,
      authorId: 10n,
      authorName: "Riya Kapoor",
      authorRole: "Co-Founder @ LexAI",
      authorAvatar: "RK",
      text: "We are building the legal co-pilot of the future! Automating contract reviews using LLMs. Reach out if you're looking for advisory/collaboration! #LegalTech #AI",
      likes: 89n,
      tags: JSON.stringify(["LegalTech", "AI"]),
      timestamp: BigInt(Date.now() - 7200000),
    },
  ];

  for (const post of seedPosts) {
    await prisma.post.upsert({
      where: { id: post.id },
      update: {},
      create: post,
    });

    await prisma.postReaction.upsert({
      where: { postId: String(post.id) },
      update: {},
      create: {
        postId: String(post.id),
        love: 120n,
        celebrate: 40n,
        thoughtful: 10n,
        clap: 30n,
        support: 12n,
        voteUp: 15n,
        voteDown: 0n,
        ratingCount: 12n,
        rating: 5n,
        shareCount: 14n,
        userReaction: null,
      },
    });
  }

  // 11. Seed AdPromotions
  const seedPromotions = [
    {
      id: 1n,
      ownerId: 1n,
      title: "PayFlow India — Series A Announcement",
      description: "Announcing our Series A funding round! Connect with us to explore partnership and investment opportunities.",
      adType: "general",
      targetAudience: "Investors, Founders",
      ctaUrl: "https://payflow.in/series-a",
      duration: 30n,
      budget: 50000n,
      status: "active",
      impressions: 12400n,
      clicks: 980n,
      conversions: 42n,
      spent: 18200n,
      createdAt: BigInt(Date.now() - 10 * 86400000),
    },
  ];

  for (const promo of seedPromotions) {
    await prisma.adPromotion.upsert({
      where: { id: promo.id },
      update: {},
      create: promo,
    });
  }

  // 12. Seed Startup Ratings
  const seedStartupRatings = [
    {
      id: 1n,
      startupId: "1", // PayFlow India Page
      startupName: "PayFlow India",
      raterId: "2",
      raterName: "Vikram Mehta",
      team: 90n,
      traction: 92n,
      market: 88n,
      product: 85n,
      funding: 80n,
      overallScore: 87.0,
      comment: "Strong team, great traction. Market timing is excellent.",
      createdAt: BigInt(Date.now() - 86400000),
    },
  ];

  for (const rating of seedStartupRatings) {
    await prisma.startupRating.upsert({
      where: { id: rating.id },
      update: {},
      create: rating,
    });
  }

  // 13. Seed Comments
  const seedComments = [
    {
      id: 1n,
      postId: 1n,
      text: "Congratulations Arjun! Huge milestone.",
      authorName: "Riya Kapoor",
      timestamp: BigInt(Date.now() - 1800000),
    },
    {
      id: 2n,
      postId: 1n,
      text: "Well deserved! Great team.",
      authorName: "Dev Anand",
      timestamp: BigInt(Date.now() - 900000),
    },
  ];

  for (const comment of seedComments) {
    await prisma.comment.upsert({
      where: { id: comment.id },
      update: {},
      create: comment,
    });
  }

  // 14. Seed BusinessPagePosts
  const seedBusinessPosts = [
    {
      id: 101n,
      pageId: 1n,
      text: "Our payment gateway now supports e-RUPI integration! Check it out.",
      pageName: "PayFlow India",
      sector: "FinTech",
      pageLogoUrl: "PF",
      timestamp: BigInt(Date.now() - 3600000 * 2),
      love: 45n,
      celebrate: 12n,
      thoughtful: 3n,
      clap: 15n,
      support: 8n,
    },
  ];

  for (const bp of seedBusinessPosts) {
    await prisma.businessPagePost.upsert({
      where: { id: bp.id },
      update: {},
      create: bp,
    });
  }

  // 15. Seed BusinessAnalytics
  const seedAnalytics = [
    {
      id: 1,
      pageId: 1n,
      period: "7d",
      impressions: 4500n,
      profileVisits: 890n,
      postReach: 3200n,
      followerGrowth: 150n,
      topPosts: JSON.stringify([{ postId: 101, text: "Our payment gateway now supports e-RUPI integration! Check it out.", reach: 2400, reactions: 83 }]),
    },
    {
      id: 2,
      pageId: 1n,
      period: "30d",
      impressions: 18400n,
      profileVisits: 3200n,
      postReach: 12500n,
      followerGrowth: 620n,
      topPosts: JSON.stringify([{ postId: 101, text: "Our payment gateway now supports e-RUPI integration! Check it out.", reach: 2400, reactions: 83 }]),
    },
    {
      id: 3,
      pageId: 1n,
      period: "all",
      impressions: 56000n,
      profileVisits: 9800n,
      postReach: 42000n,
      followerGrowth: 2100n,
      topPosts: JSON.stringify([{ postId: 101, text: "Our payment gateway now supports e-RUPI integration! Check it out.", reach: 2400, reactions: 83 }]),
    },
  ];

  for (const ba of seedAnalytics) {
    await prisma.businessAnalytics.upsert({
      where: { id: ba.id },
      update: {},
      create: ba,
    });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
