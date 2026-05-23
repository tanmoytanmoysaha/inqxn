import Types "../types/user";

module {
  public func getDemoUser() : Types.User {
    {
      id = 1;
      name = "Arjun Mehta";
      bio = "Serial entrepreneur & angel investor. Building the future of FinTech in India. Ex-Razorpay, IIT Bombay alumnus. Passionate about democratizing financial access for Bharat.";
      avatar = "https://api.dicebear.com/7.x/avataaars/svg?seed=ArjunMehta";
      skills = ["FinTech", "Product Strategy", "Fundraising", "Go-to-Market", "B2B Sales"];
      earnings = 124500;
      isVerified = true;
      role = "Founder & CEO";
      company = "PayFlow India";
      sector = "FinTech";
      location = "Bangalore, Karnataka";
    };
  };
};
