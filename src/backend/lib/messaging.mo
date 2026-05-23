import Types "../types/messaging";

module {
  public func getConversations() : [Types.Conversation] {
    [
      {
        id = 1;
        participantName = "Priya Sharma";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=PriyaSharma";
        participantRole = "Co-founder, EduSpark";
        lastMessage = "Would love to explore a partnership with PayFlow for in-app payments!";
        lastMessageTime = 1714010000000000000;
        unreadCount = 2;
        messages = [
          {
            id = 1;
            senderId = 2;
            senderName = "Priya Sharma";
            text = "Hi Arjun! I saw your post about PayFlow's growth. Incredible numbers! 🚀";
            timestamp = 1713900000000000000;
            isOwn = false;
          },
          {
            id = 2;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Hey Priya! Thanks so much. EduSpark's 500K learner milestone is equally impressive. Congrats!";
            timestamp = 1713903600000000000;
            isOwn = true;
          },
          {
            id = 3;
            senderId = 2;
            senderName = "Priya Sharma";
            text = "Thank you! I've been meaning to reach out. We're looking for a payment partner for our subscription products.";
            timestamp = 1713907200000000000;
            isOwn = false;
          },
          {
            id = 4;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "That's perfect timing! We just launched our EdTech vertical with special pricing. Can we hop on a call this week?";
            timestamp = 1713910800000000000;
            isOwn = true;
          },
          {
            id = 5;
            senderId = 2;
            senderName = "Priya Sharma";
            text = "Absolutely! Thursday 3pm works for me. Let me send you a calendar invite.";
            timestamp = 1713914400000000000;
            isOwn = false;
          },
          {
            id = 6;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Perfect. Looking forward to it! I'll prepare a deck on our EdTech pricing.";
            timestamp = 1713918000000000000;
            isOwn = true;
          },
          {
            id = 7;
            senderId = 2;
            senderName = "Priya Sharma";
            text = "Would love to explore a partnership with PayFlow for in-app payments!";
            timestamp = 1714010000000000000;
            isOwn = false;
          },
        ];
      },
      {
        id = 2;
        participantName = "Rohit Bansal";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=RohitBansal";
        participantRole = "Partner, Nexus Venture Partners";
        lastMessage = "Can you share your Series A deck? We're actively looking at FinTech.";
        lastMessageTime = 1713980000000000000;
        unreadCount = 1;
        messages = [
          {
            id = 1;
            senderId = 3;
            senderName = "Rohit Bansal";
            text = "Arjun, your PayFlow metrics are impressive. We've been tracking you for a while.";
            timestamp = 1713800000000000000;
            isOwn = false;
          },
          {
            id = 2;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Rohit! Big fan of Nexus's portfolio. Would love to get on your radar officially.";
            timestamp = 1713803600000000000;
            isOwn = true;
          },
          {
            id = 3;
            senderId = 3;
            senderName = "Rohit Bansal";
            text = "You're already on it! What's your current ARR and growth rate?";
            timestamp = 1713807200000000000;
            isOwn = false;
          },
          {
            id = 4;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "₹18Cr ARR, growing at 15% MoM for the past 8 months. 94% gross margins on SaaS revenue.";
            timestamp = 1713810800000000000;
            isOwn = true;
          },
          {
            id = 5;
            senderId = 3;
            senderName = "Rohit Bansal";
            text = "Those are strong numbers! Can you share your Series A deck? We're actively looking at FinTech.";
            timestamp = 1713980000000000000;
            isOwn = false;
          },
        ];
      },
      {
        id = 3;
        participantName = "Deepak Verma";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=DeepakVerma";
        participantRole = "Freelance UI/UX Designer";
        lastMessage = "I can start the design sprint next Monday. Rate is ₹80k/week.";
        lastMessageTime = 1713920000000000000;
        unreadCount = 0;
        messages = [
          {
            id = 1;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Hey Deepak! Saw your portfolio — absolutely love your work for Swiggy. We need a redesign for our merchant dashboard.";
            timestamp = 1713700000000000000;
            isOwn = true;
          },
          {
            id = 2;
            senderId = 4;
            senderName = "Deepak Verma";
            text = "Thanks Arjun! Merchant dashboards are my jam. What's the scope? Are we talking full redesign or just UX improvements?";
            timestamp = 1713703600000000000;
            isOwn = false;
          },
          {
            id = 3;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Full redesign. We have 50,000 merchants who complain about discoverability. We need a complete overhaul.";
            timestamp = 1713707200000000000;
            isOwn = true;
          },
          {
            id = 4;
            senderId = 4;
            senderName = "Deepak Verma";
            text = "Got it. I'd do a 2-week discovery sprint first — user interviews, heuristic audit, then full design. Makes sense?";
            timestamp = 1713710800000000000;
            isOwn = false;
          },
          {
            id = 5;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Perfect approach! What's your availability and rates?";
            timestamp = 1713714400000000000;
            isOwn = true;
          },
          {
            id = 6;
            senderId = 4;
            senderName = "Deepak Verma";
            text = "I can start the design sprint next Monday. Rate is ₹80k/week.";
            timestamp = 1713920000000000000;
            isOwn = false;
          },
        ];
      },
      {
        id = 4;
        participantName = "Amit Agarwal";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=AmitAgarwal";
        participantRole = "Angel Investor & Mentor";
        lastMessage = "Happy to be your advisor. Let's do a quick intro call first.";
        lastMessageTime = 1713600000000000000;
        unreadCount = 0;
        messages = [
          {
            id = 1;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Amit, I've been following your content for years. Your post about pitch decks changed how I think about fundraising.";
            timestamp = 1713500000000000000;
            isOwn = true;
          },
          {
            id = 2;
            senderId = 5;
            senderName = "Amit Agarwal";
            text = "Thank you Arjun! That means a lot. What are you building at PayFlow?";
            timestamp = 1713503600000000000;
            isOwn = false;
          },
          {
            id = 3;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Embedded payments for SMBs in India. Think Stripe but with UPI, BNPL, and merchant cash advance built in natively.";
            timestamp = 1713507200000000000;
            isOwn = true;
          },
          {
            id = 4;
            senderId = 5;
            senderName = "Amit Agarwal";
            text = "Oh interesting! I've been waiting for someone to really nail this for Indian SMBs. What's your distribution strategy?";
            timestamp = 1713510800000000000;
            isOwn = false;
          },
          {
            id = 5;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Partnering with accounting software like Tally and Zoho. Also direct sales to chartered accountant networks.";
            timestamp = 1713514400000000000;
            isOwn = true;
          },
          {
            id = 6;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Would you consider being an advisor? Your go-to-market experience would be invaluable.";
            timestamp = 1713518000000000000;
            isOwn = true;
          },
          {
            id = 7;
            senderId = 5;
            senderName = "Amit Agarwal";
            text = "Happy to be your advisor. Let's do a quick intro call first.";
            timestamp = 1713600000000000000;
            isOwn = false;
          },
        ];
      },
      {
        id = 5;
        participantName = "Sneha Reddy";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=SnehaReddy";
        participantRole = "Founder, HealthBridge";
        lastMessage = "PayFlow + HealthBridge integration could be a game-changer for healthcare payments!";
        lastMessageTime = 1713400000000000000;
        unreadCount = 0;
        messages = [
          {
            id = 1;
            senderId = 6;
            senderName = "Sneha Reddy";
            text = "Arjun, loved your fireside chat at TechSparks Bangalore. Healthcare payments in India is a mess!";
            timestamp = 1713200000000000000;
            isOwn = false;
          },
          {
            id = 2;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Sneha! Yes, it's one of the biggest pain points. No standardization, multiple systems that don't talk to each other.";
            timestamp = 1713203600000000000;
            isOwn = true;
          },
          {
            id = 3;
            senderId = 6;
            senderName = "Sneha Reddy";
            text = "We deal with this every day at HealthBridge. Patients drop off because the payment experience is terrible.";
            timestamp = 1713207200000000000;
            isOwn = false;
          },
          {
            id = 4;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "We have a HealthTech payments module in the roadmap. What are the top 3 issues your patients face?";
            timestamp = 1713210800000000000;
            isOwn = true;
          },
          {
            id = 5;
            senderId = 6;
            senderName = "Sneha Reddy";
            text = "PayFlow + HealthBridge integration could be a game-changer for healthcare payments!";
            timestamp = 1713400000000000000;
            isOwn = false;
          },
        ];
      },
      {
        id = 6;
        participantName = "Ananya Singh";
        participantAvatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=AnanyaSingh";
        participantRole = "Co-founder, KisanHub";
        lastMessage = "The farmers on our platform would really benefit from instant payment settlement!";
        lastMessageTime = 1713100000000000000;
        unreadCount = 0;
        messages = [
          {
            id = 1;
            senderId = 7;
            senderName = "Ananya Singh";
            text = "Hi Arjun! Met you briefly at YC India event last month. Our farmers need faster payment settlement.";
            timestamp = 1713000000000000000;
            isOwn = false;
          },
          {
            id = 2;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "Hi Ananya! Yes, I remember. AgriTech payments is fascinating. Current T+3 settlement is brutal for small farmers.";
            timestamp = 1713003600000000000;
            isOwn = true;
          },
          {
            id = 3;
            senderId = 7;
            senderName = "Ananya Singh";
            text = "Exactly! Farmers need money instantly after harvest to buy seeds for the next cycle.";
            timestamp = 1713007200000000000;
            isOwn = false;
          },
          {
            id = 4;
            senderId = 1;
            senderName = "Arjun Mehta";
            text = "We have an instant settlement feature with a small fee. Would work perfectly for your use case.";
            timestamp = 1713010800000000000;
            isOwn = true;
          },
          {
            id = 5;
            senderId = 7;
            senderName = "Ananya Singh";
            text = "The farmers on our platform would really benefit from instant payment settlement!";
            timestamp = 1713100000000000000;
            isOwn = false;
          },
        ];
      },
    ];
  };

  public func getMessages(conversationId : Nat) : [Types.Message] {
    let convs = getConversations();
    let convOpt = convs.find(func(c) { c.id == conversationId });
    switch (convOpt) {
      case (?conv) { conv.messages };
      case null { [] };
    };
  };
};
