import Types "../types/business";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";

module {
  public func seedPages(pages : List.List<Types.BusinessPage>, nextId : { var value : Nat }) {
    pages.add({
      id = 0;
      ownerId = 2;
      name = "PayZen FinTech";
      tagline = "Simplifying payments for Bharat's next billion";
      about = "PayZen is a full-stack FinTech platform offering UPI-based payments, digital lending, and wealth management solutions tailored for India's tier-2 and tier-3 cities. We process ₹500 Cr+ monthly transactions and serve 3M+ users.";
      sector = "FinTech";
      logoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=PZ&backgroundColor=0ea5e9";
      coverUrl = "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=60";
      createdAt = 1_700_000_000_000_000_000;
      followerCount = 12400;
      verified = true;
      website = "https://payzen.in";
      location = "Bengaluru, India";
    });

    pages.add({
      id = 1;
      ownerId = 3;
      name = "LearnBridge EdTech";
      tagline = "Bridging the education gap across India";
      about = "LearnBridge is an AI-powered adaptive learning platform serving K-12 and upskilling markets in India. With 500K+ active learners across 20 states, we're making quality education accessible to every student regardless of geography or income.";
      sector = "EdTech";
      logoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=LB&backgroundColor=8b5cf6";
      coverUrl = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=60";
      createdAt = 1_698_000_000_000_000_000;
      followerCount = 28900;
      verified = true;
      website = "https://learnbridge.in";
      location = "Delhi NCR, India";
    });

    pages.add({
      id = 2;
      ownerId = 4;
      name = "MediPulse HealthTech";
      tagline = "Your health, digitized end-to-end";
      about = "MediPulse provides a full-stack digital health platform — from symptom checker and teleconsultation to prescription management and home diagnostics. Currently serving 2L+ monthly patients across 18 states with a network of 5,000+ verified doctors.";
      sector = "HealthTech";
      logoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=MP&backgroundColor=10b981";
      coverUrl = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=60";
      createdAt = 1_696_000_000_000_000_000;
      followerCount = 19700;
      verified = true;
      website = "https://medipulse.care";
      location = "Hyderabad, India";
    });

    pages.add({
      id = 3;
      ownerId = 5;
      name = "QuantumCore DeepTech";
      tagline = "Building India's deep-tech future";
      about = "QuantumCore develops AI and quantum computing solutions for enterprise clients across BFSI, defence, and research sectors. Our quantum-safe encryption and AI inference chips are helping India lead the next wave of technological innovation.";
      sector = "DeepTech";
      logoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=QC&backgroundColor=f59e0b";
      coverUrl = "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=60";
      createdAt = 1_694_000_000_000_000_000;
      followerCount = 8300;
      verified = false;
      website = "https://quantumcore.tech";
      location = "Pune, India";
    });

    nextId.value := 4;
  };

  public func seedPagePosts(posts : List.List<Types.BusinessPagePost>, nextId : { var value : Nat }) {
    posts.add({
      id = 0;
      pageId = 0;
      pageName = "PayZen FinTech";
      pageLogoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=PZ&backgroundColor=0ea5e9";
      text = "📊 PayZen Q3 Update: We just processed ₹500 Cr in monthly transactions — a 3x growth from last year! Our UPI success rate is now 99.4%, the highest in our category. Thank you to our 3M+ users and 50,000+ merchant partners across Bharat. Onwards to ₹1000 Cr! 🚀 #FinTech #BharatPayments #Growth";
      timestamp = 1_714_000_000_000_000_000;
      reactions = { love = 342; celebrate = 891; thoughtful = 45; clap = 1204; support = 67 };
      sector = "FinTech";
    });

    posts.add({
      id = 1;
      pageId = 1;
      pageName = "LearnBridge EdTech";
      pageLogoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=LB&backgroundColor=8b5cf6";
      text = "🎓 Milestone Alert! LearnBridge crosses 500,000 active learners this month. 40% of our students are from tier-2 and tier-3 cities — proof that quality education can reach every corner of India. Our AI-powered adaptive curriculum has improved average scores by 34%. #EdTech #Education #BharatFirst";
      timestamp = 1_713_900_000_000_000_000;
      reactions = { love = 1205; celebrate = 2341; thoughtful = 89; clap = 3400; support = 234 };
      sector = "EdTech";
    });

    posts.add({
      id = 2;
      pageId = 2;
      pageName = "MediPulse HealthTech";
      pageLogoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=MP&backgroundColor=10b981";
      text = "🏥 We're proud to announce MediPulse has expanded to 18 states with 5,000+ verified doctors on our platform. Last month alone, we facilitated 2 lakh telemedicine consultations. Rural India finally has access to quality healthcare, anytime, anywhere. #HealthTech #DigitalHealth #India";
      timestamp = 1_713_800_000_000_000_000;
      reactions = { love = 789; celebrate = 1234; thoughtful = 156; clap = 2100; support = 445 };
      sector = "HealthTech";
    });

    posts.add({
      id = 3;
      pageId = 3;
      pageName = "QuantumCore DeepTech";
      pageLogoUrl = "https://api.dicebear.com/7.x/initials/svg?seed=QC&backgroundColor=f59e0b";
      text = "⚛️ QuantumCore's quantum-safe encryption chip has successfully completed its first government trial. This is a major step towards India's digital sovereignty. We're also announcing a partnership with IIT Bombay for next-gen AI inference research. Exciting times for Indian DeepTech! #DeepTech #QuantumComputing #MakeInIndia";
      timestamp = 1_713_700_000_000_000_000;
      reactions = { love = 234; celebrate = 567; thoughtful = 890; clap = 1123; support = 78 };
      sector = "DeepTech";
    });

    nextId.value := 4;
  };

  public func getPages(pages : List.List<Types.BusinessPage>, sector : ?Text) : [Types.BusinessPage] {
    switch (sector) {
      case (?s) {
        pages.filter(func(p) { p.sector == s }).toArray();
      };
      case null {
        pages.toArray();
      };
    };
  };

  public func getPage(pages : List.List<Types.BusinessPage>, pageId : Types.BusinessPageId) : ?Types.BusinessPage {
    pages.find(func(p) { p.id == pageId });
  };

  public func createPage(
    pages : List.List<Types.BusinessPage>,
    nextId : { var value : Nat },
    ownerId : Common.UserId,
    name : Text,
    tagline : Text,
    about : Text,
    sector : Text,
    logoUrl : Text,
    coverUrl : Text,
    website : Text,
    location : Text,
  ) : Types.BusinessPage {
    let page : Types.BusinessPage = {
      id = nextId.value;
      ownerId;
      name;
      tagline;
      about;
      sector;
      logoUrl;
      coverUrl;
      createdAt = Time.now();
      followerCount = 0;
      verified = false;
      website;
      location;
    };
    pages.add(page);
    nextId.value += 1;
    page;
  };

  public func updatePage(
    pages : List.List<Types.BusinessPage>,
    pageId : Types.BusinessPageId,
    callerId : Common.UserId,
    name : Text,
    tagline : Text,
    about : Text,
    sector : Text,
    website : Text,
    location : Text,
  ) : Bool {
    let idx = pages.findIndex(func(p) { p.id == pageId });
    switch (idx) {
      case (?i) {
        let existing = pages.at(i);
        if (existing.ownerId != callerId) Runtime.trap("Not page owner");
        pages.put(i, { existing with name; tagline; about; sector; website; location });
        true;
      };
      case null { false };
    };
  };

  public func followPage(
    pages : List.List<Types.BusinessPage>,
    followers : Map.Map<Common.UserId, Set.Set<Types.BusinessPageId>>,
    pageId : Types.BusinessPageId,
    userId : Common.UserId,
  ) : Bool {
    let userFollows = switch (followers.get(userId)) {
      case (?s) { s };
      case null {
        let s = Set.empty<Types.BusinessPageId>();
        followers.add(userId, s);
        s;
      };
    };
    if (userFollows.contains(pageId)) {
      return false;
    };
    userFollows.add(pageId);
    let idx = pages.findIndex(func(p) { p.id == pageId });
    switch (idx) {
      case (?i) {
        let p = pages.at(i);
        pages.put(i, { p with followerCount = p.followerCount + 1 });
      };
      case null {};
    };
    true;
  };

  public func unfollowPage(
    pages : List.List<Types.BusinessPage>,
    followers : Map.Map<Common.UserId, Set.Set<Types.BusinessPageId>>,
    pageId : Types.BusinessPageId,
    userId : Common.UserId,
  ) : Bool {
    switch (followers.get(userId)) {
      case (?userFollows) {
        if (not userFollows.contains(pageId)) return false;
        userFollows.remove(pageId);
        let idx = pages.findIndex(func(p) { p.id == pageId });
        switch (idx) {
          case (?i) {
            let p = pages.at(i);
            if (p.followerCount > 0) {
              pages.put(i, { p with followerCount = p.followerCount - 1 });
            };
          };
          case null {};
        };
        true;
      };
      case null { false };
    };
  };

  public func getPagePosts(posts : List.List<Types.BusinessPagePost>, pageId : Types.BusinessPageId) : [Types.BusinessPagePost] {
    posts.filter(func(p) { p.pageId == pageId }).toArray();
  };

  public func createPagePost(
    posts : List.List<Types.BusinessPagePost>,
    nextId : { var value : Nat },
    pages : List.List<Types.BusinessPage>,
    pageId : Types.BusinessPageId,
    callerId : Common.UserId,
    text : Text,
  ) : Types.BusinessPagePost {
    let page = switch (pages.find(func(p) { p.id == pageId })) {
      case (?p) { p };
      case null { Runtime.trap("Page not found") };
    };
    if (page.ownerId != callerId) Runtime.trap("Not page owner");
    let post : Types.BusinessPagePost = {
      id = nextId.value;
      pageId;
      pageName = page.name;
      pageLogoUrl = page.logoUrl;
      text;
      timestamp = Time.now();
      reactions = { love = 0; celebrate = 0; thoughtful = 0; clap = 0; support = 0 };
      sector = page.sector;
    };
    posts.add(post);
    nextId.value += 1;
    post;
  };

  public func getAnalytics(
    pages : List.List<Types.BusinessPage>,
    posts : List.List<Types.BusinessPagePost>,
    pageId : Types.BusinessPageId,
    period : Text,
  ) : ?Types.BusinessAnalytics {
    switch (pages.find(func(p) { p.id == pageId })) {
      case null { null };
      case (?page) {
        let pagePosts = posts.filter(func(p) { p.pageId == pageId });
        let topPosts = pagePosts.map<Types.BusinessPagePost, Types.TopPost>(
          func(p : Types.BusinessPagePost) : Types.TopPost {
            let totalReactions = p.reactions.love + p.reactions.celebrate + p.reactions.thoughtful + p.reactions.clap + p.reactions.support;
            let snippet = if (p.text.size() > 80) { p.text.size().toText() # "..." } else { p.text };
            {
              postId = p.id;
              text = snippet;
              reach = totalReactions * 12;
              reactions = totalReactions;
            };
          }
        ).toArray();
        // compute impressions based on follower count and period
        let multiplier : Nat = switch (period) {
          case "7d" { 7 };
          case "30d" { 30 };
          case _ { 90 };
        };
        ?{
          pageId;
          period;
          impressions = page.followerCount * multiplier * 3;
          profileVisits = page.followerCount * multiplier / 2;
          followerGrowth = page.followerCount / 10;
          postReach = page.followerCount * multiplier * 2;
          topPosts;
        };
      };
    };
  };
};
