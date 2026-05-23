import Types "../types/feed";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

module {
  let defaultReactions : Types.PostReactions = {
    love = 0;
    celebrate = 0;
    thoughtful = 0;
    clap = 0;
    support = 0;
    voteUp = 0;
    voteDown = 0;
    rating = 0;
    ratingCount = 0;
  };

  public func getPosts() : [Types.Post] {
    [
      {
        id = 1;
        authorId = 2;
        authorName = "Priya Sharma";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaSharma";
        authorRole = "Co-founder, EduSpark";
        text = "🚀 Excited to announce EduSpark just crossed 500K active learners! From a dorm room in IIT Delhi to impacting half a million students across tier-2 and tier-3 cities — this journey has been surreal. EdTech in India is just getting started. Grateful to our amazing team and early investors! #EdTech #Startup #BharatFirst";
        timestamp = 1714000000000000000;
        likes = 847;
        reactions = { love = 312; celebrate = 280; thoughtful = 45; clap = 150; support = 60; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 1;
            authorName = "Rahul Gupta";
            text = "Incredible milestone Priya! The impact you're creating in rural India is phenomenal 🙌";
            timestamp = 1714003600000000000;
          },
          {
            id = 2;
            authorName = "Vikram Nair";
            text = "This is why we invest in mission-driven founders. Congrats! Would love to connect.";
            timestamp = 1714007200000000000;
          },
        ];
        tags = ["EdTech", "Startup", "BharatFirst"];
      },
      {
        id = 2;
        authorId = 3;
        authorName = "Rohit Bansal";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=RohitBansal";
        authorRole = "Partner, Nexus Venture Partners";
        text = "India's AgriTech sector is sitting on a $24B opportunity. We've been meeting 40+ AgriTech startups this quarter — the quality of founders has improved dramatically. Key trends we're tracking: (1) Precision farming with IoT (2) B2B commodity trading platforms (3) Post-harvest cold chain logistics. DM if you're building in this space. 🌾";
        timestamp = 1713950000000000000;
        likes = 1243;
        reactions = { love = 420; celebrate = 380; thoughtful = 198; clap = 190; support = 55; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 3;
            authorName = "Ananya Singh";
            text = "We're building exactly this at KisanHub! Would love to share our traction numbers with you.";
            timestamp = 1713953600000000000;
          },
        ];
        tags = ["AgriTech", "VentureCapital", "India"];
      },
      {
        id = 3;
        authorId = 4;
        authorName = "Sneha Reddy";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaReddy";
        authorRole = "Founder, HealthBridge";
        text = "Hot take: Telemedicine is not enough. India needs the entire healthcare journey to be digitized — discovery, booking, consultation, prescription, pharmacy, and follow-up. That's what we're building at HealthBridge. Currently at 2 lakh monthly consultations across 18 states. Next stop: 1 crore. #HealthTech #D2C #Startup";
        timestamp = 1713900000000000000;
        likes = 592;
        reactions = { love = 210; celebrate = 145; thoughtful = 89; clap = 100; support = 48; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 4;
            authorName = "Dr. Anil Kumar";
            text = "As a doctor, I love what you're building. The follow-up part is so broken right now!";
            timestamp = 1713903600000000000;
          },
          {
            id = 5;
            authorName = "Meera Joshi";
            text = "Invested in HealthTech across Southeast Asia. India market is unique. Would love to chat!";
            timestamp = 1713907200000000000;
          },
        ];
        tags = ["HealthTech", "D2C", "Startup"];
      },
      {
        id = 4;
        authorId = 5;
        authorName = "Karan Malhotra";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=KaranMalhotra";
        authorRole = "CTO, LogiSwift";
        text = "We reduced our AWS bill by 60% in 3 months. Here's how: 1️⃣ Moved from EC2 to spot instances for non-critical workloads 2️⃣ Implemented aggressive caching with Redis 3️⃣ Database query optimization (this alone saved 30%) 4️⃣ Right-sized our RDS instances 5️⃣ Used CloudFront for static assets. Thread 🧵 for the full technical breakdown.";
        timestamp = 1713850000000000000;
        likes = 2104;
        reactions = { love = 580; celebrate = 720; thoughtful = 340; clap = 400; support = 64; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 6;
            authorName = "Deepak Verma";
            text = "This is gold. We're burning too much on infra. Bookmarking this!";
            timestamp = 1713853600000000000;
          },
        ];
        tags = ["Engineering", "AWS", "CostOptimization"];
      },
      {
        id = 5;
        authorId = 6;
        authorName = "Divya Pillai";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=DivyaPillai";
        authorRole = "Founder, GreenCart";
        text = "Sustainability is not just good ethics — it's good business. GreenCart just hit ₹50 Cr ARR selling organic and sustainable products. Our customers are increasingly Gen Z who vote with their wallet. The brand loyalty is 3x compared to traditional e-commerce. Building the Whole Foods of India 🌿 #SustainableBusiness #D2C #GenZ";
        timestamp = 1713800000000000000;
        likes = 734;
        reactions = { love = 280; celebrate = 200; thoughtful = 92; clap = 120; support = 42; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 7;
            authorName = "Arjun Mehta";
            text = "Divya, this is inspiring! The Gen Z consumer behavior data you shared last week was eye-opening.";
            timestamp = 1713803600000000000;
          },
        ];
        tags = ["Sustainability", "D2C", "GenZ"];
      },
      {
        id = 6;
        authorId = 7;
        authorName = "Amit Agarwal";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=AmitAgarwal";
        authorRole = "Angel Investor & Mentor";
        text = "I've reviewed 200+ pitch decks this year. The #1 mistake I see: founders spend 10 slides on the product and 1 slide on the business model. Investors invest in businesses, not products. Tell me: How do you make money? How much does it cost to acquire a customer? What's your payback period? Get these answers crisp before your next pitch. 💡";
        timestamp = 1713750000000000000;
        likes = 3891;
        reactions = { love = 1200; celebrate = 980; thoughtful = 560; clap = 900; support = 251; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 8;
            authorName = "Nisha Kapoor";
            text = "This advice alone is worth a mentorship session. Thank you Amit!";
            timestamp = 1713753600000000000;
          },
          {
            id = 9;
            authorName = "Siddharth Rao";
            text = "And the team slide! Investors bet on founders, need to see why YOU can do this.";
            timestamp = 1713757200000000000;
          },
        ];
        tags = ["StartupAdvice", "Fundraising", "PitchDeck"];
      },
      {
        id = 7;
        authorId = 8;
        authorName = "Neha Saxena";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=NehaSaxena";
        authorRole = "Co-founder, LegalEasy";
        text = "LegalTech is criminally underserved in India. 99% of MSMEs don't have access to quality legal help. We're changing that with AI-powered contract generation, legal Q&A, and on-demand lawyer access — starting at ₹499/month. Just closed our Seed round of $1.2M. Hiring engineers and legal tech experts! 🏛️ #LegalTech #MSME #Hiring";
        timestamp = 1713700000000000000;
        likes = 456;
        reactions = { love = 180; celebrate = 120; thoughtful = 68; clap = 70; support = 18; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 10;
            authorName = "Ravi Shankar";
            text = "Finally someone is solving this! Sent you a DM regarding the engineering role.";
            timestamp = 1713703600000000000;
          },
        ];
        tags = ["LegalTech", "MSME", "Hiring"];
      },
      {
        id = 8;
        authorId = 9;
        authorName = "Vikram Nair";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=VikramNair";
        authorRole = "Founder, DriveSync";
        text = "EV adoption in India is accelerating faster than most people realize. DriveSync's fleet management platform now tracks 12,000+ electric vehicles across Mumbai, Delhi, and Bangalore. The operational efficiency gains for fleet operators are 40% compared to petrol vehicles. The future is electric, and it's happening NOW. ⚡🚗 #EV #CleanTech #Mobility";
        timestamp = 1713650000000000000;
        likes = 1087;
        reactions = { love = 380; celebrate = 340; thoughtful = 120; clap = 200; support = 47; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 11;
            authorName = "Priya Sharma";
            text = "The intersection of EVs and SaaS is so interesting. Would love to explore partnerships!";
            timestamp = 1713653600000000000;
          },
        ];
        tags = ["EV", "CleanTech", "Mobility"];
      },
      {
        id = 9;
        authorId = 10;
        authorName = "Pooja Iyer";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=PoojaIyer";
        authorRole = "Product Lead, Razorpay";
        text = "After 4 years at Razorpay, I'm taking the leap to build my own company in the InsurTech space. India has 1.4B people but only 4% insurance penetration. The opportunity is massive. Starting to have conversations with potential co-founders and early investors. If you're passionate about financial inclusion, let's talk! 🙏 #Entrepreneurship #InsurTech #NewBeginnings";
        timestamp = 1713600000000000000;
        likes = 2341;
        reactions = { love = 890; celebrate = 760; thoughtful = 310; clap = 280; support = 101; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 12;
            authorName = "Rohit Bansal";
            text = "Pooja! We should definitely talk. InsurTech is on our investment radar for this quarter.";
            timestamp = 1713603600000000000;
          },
          {
            id = 13;
            authorName = "Amit Agarwal";
            text = "Courageous move! The best founders I know took this exact leap. DM me.";
            timestamp = 1713607200000000000;
          },
        ];
        tags = ["Entrepreneurship", "InsurTech", "NewBeginnings"];
      },
      {
        id = 10;
        authorId = 11;
        authorName = "Sanjay Kapoor";
        authorAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=SanjayKapoor";
        authorRole = "Freelance Full-Stack Developer";
        text = "Just completed my 50th freelance project on INQXN! In 18 months, I've earned ₹28 lakhs working with 23 different startups — from early-stage to Series B. The best part? I get to work on diverse problems and build my skills faster than any full-time job. If you're a developer considering freelancing, the opportunity in the Indian startup ecosystem is HUGE. 💻🚀";
        timestamp = 1713550000000000000;
        likes = 1876;
        reactions = { love = 620; celebrate = 580; thoughtful = 200; clap = 380; support = 96; voteUp = 0; voteDown = 0; rating = 0; ratingCount = 0 };
        comments = [
          {
            id = 14;
            authorName = "Neha Saxena";
            text = "Sanjay, we're hiring! Check our job post. Your React + Node skills are exactly what we need.";
            timestamp = 1713553600000000000;
          },
        ];
        tags = ["Freelancing", "WebDev", "CareerAdvice"];
      },
    ];
  };

  public func reactToPost(
    reactions : Map.Map<Common.PostId, Types.PostReactionsInternal>,
    postId : Common.PostId,
    userId : Common.UserId,
    reactionType : Text,
  ) : Types.PostReactions {
    let existing = switch (reactions.get(postId)) {
      case (?r) { r };
      case null {
        // Initialize from static post data
        let staticPost = switch (getPosts().find(func(p) { p.id == postId })) {
          case (?p) { p.reactions };
          case null { defaultReactions };
        };
        let r : Types.PostReactionsInternal = {
          postId;
          userReactions = [];
          counts = staticPost;
        };
        reactions.add(postId, r);
        r;
      };
    };

    // Check if user already has this reaction (toggle)
    let prevReaction = existing.userReactions.find(func(pair : (Common.UserId, Text)) : Bool { let (id, _) = pair; id == userId });
    let (newUserReactions, newCounts) = switch (prevReaction) {
      case (?(_, prevType)) {
        if (prevType == reactionType) {
          // Remove reaction (toggle off)
          let filtered = existing.userReactions.filter(func(pair : (Common.UserId, Text)) : Bool { let (id, _) = pair; id != userId });
          let counts = decrementReaction(existing.counts, reactionType);
          (filtered, counts);
        } else {
          // Change reaction
          let updated = existing.userReactions.filter(func(pair : (Common.UserId, Text)) : Bool { let (id, _) = pair; id != userId });
          let withNew = updated.concat([(userId, reactionType)]);
          let counts = decrementReaction(incrementReaction(existing.counts, reactionType), prevType);
          (withNew, counts);
        };
      };
      case null {
        // Add new reaction
        let withNew = existing.userReactions.concat([(userId, reactionType)]);
        let counts = incrementReaction(existing.counts, reactionType);
        (withNew, counts);
      };
    };

    let updated : Types.PostReactionsInternal = {
      postId;
      userReactions = newUserReactions;
      counts = newCounts;
    };
    reactions.add(postId, updated);
    newCounts;
  };

  public func getPostReactions(
    reactions : Map.Map<Common.PostId, Types.PostReactionsInternal>,
    postId : Common.PostId,
  ) : Types.PostReactions {
    switch (reactions.get(postId)) {
      case (?r) { r.counts };
      case null {
        switch (getPosts().find(func(p) { p.id == postId })) {
          case (?p) { p.reactions };
          case null { defaultReactions };
        };
      };
    };
  };

  func incrementReaction(counts : Types.PostReactions, reactionType : Text) : Types.PostReactions {
    switch (reactionType) {
      case "love" { { counts with love = counts.love + 1 } };
      case "celebrate" { { counts with celebrate = counts.celebrate + 1 } };
      case "thoughtful" { { counts with thoughtful = counts.thoughtful + 1 } };
      case "clap" { { counts with clap = counts.clap + 1 } };
      case "support" { { counts with support = counts.support + 1 } };
      case "voteUp" { { counts with voteUp = counts.voteUp + 1 } };
      case "voteDown" { { counts with voteDown = counts.voteDown + 1 } };
      case _ { counts };
    };
  };

  func decrementReaction(counts : Types.PostReactions, reactionType : Text) : Types.PostReactions {
    switch (reactionType) {
      case "love" { { counts with love = if (counts.love > 0) counts.love - 1 else 0 } };
      case "celebrate" { { counts with celebrate = if (counts.celebrate > 0) counts.celebrate - 1 else 0 } };
      case "thoughtful" { { counts with thoughtful = if (counts.thoughtful > 0) counts.thoughtful - 1 else 0 } };
      case "clap" { { counts with clap = if (counts.clap > 0) counts.clap - 1 else 0 } };
      case "support" { { counts with support = if (counts.support > 0) counts.support - 1 else 0 } };
      case "voteUp" { { counts with voteUp = if (counts.voteUp > 0) counts.voteUp - 1 else 0 } };
      case "voteDown" { { counts with voteDown = if (counts.voteDown > 0) counts.voteDown - 1 else 0 } };
      case _ { counts };
    };
  };
};
