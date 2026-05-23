import Types "../types/modules";

module {
  public func getModules() : [Types.AppModule] {
    [
      {
        id = 1;
        name = "Know-How";
        icon = "BookOpen";
        description = "Buy and sell expert knowledge. Host paid sessions, courses, and Q&A with India's top founders and professionals.";
        category = "Learning";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 2;
        name = "Jobs";
        icon = "Briefcase";
        description = "Startup-native job board. Find equity-based roles, internships, and contract work at India's fastest-growing startups.";
        category = "Career";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 3;
        name = "Events";
        icon = "Calendar";
        description = "Discover and host startup events, pitch competitions, hackathons, and networking meetups across India.";
        category = "Networking";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 4;
        name = "Advisory";
        icon = "Users";
        description = "Get matched with experienced advisors and mentors. Book paid advisory calls with industry veterans and serial entrepreneurs.";
        category = "Mentorship";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 5;
        name = "Fundraisers";
        icon = "TrendingUp";
        description = "Raise capital from India's angel network. Showcase your startup to 10,000+ verified investors in one place.";
        category = "Funding";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 6;
        name = "Boardroom";
        icon = "LayoutDashboard";
        description = "Virtual boardroom for remote teams. Structured decision-making, voting, and governance tools for startup boards.";
        category = "Governance";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 7;
        name = "Collab Hub";
        icon = "Monitor";
        description = "Collaborative workspaces for distributed teams. Project management, async communication, and productivity tools built for startups.";
        category = "Productivity";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 8;
        name = "Insights";
        icon = "BarChart2";
        description = "AI-powered market intelligence and competitive analysis. Get data-driven insights on Indian startup ecosystem trends.";
        category = "Analytics";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 9;
        name = "Marketplace";
        icon = "ShoppingBag";
        description = "Buy and sell startup assets, templates, SaaS tools, and digital products. India's first startup-native digital marketplace.";
        category = "Commerce";
        isActive = true;
        comingSoon = false;
      },
      {
        id = 10;
        name = "Exchange";
        icon = "ArrowLeftRight";
        description = "Equity exchange platform. Trade startup equity, ESOPs, and convertible notes in a compliant, transparent marketplace.";
        category = "Finance";
        isActive = true;
        comingSoon = false;
      },
    ];
  };
};
