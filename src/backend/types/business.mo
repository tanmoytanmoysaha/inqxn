import Common "common";

module {
  public type BusinessPageId = Nat;
  public type BusinessPagePostId = Nat;

  public type BusinessPage = {
    id : BusinessPageId;
    ownerId : Common.UserId;
    name : Text;
    tagline : Text;
    about : Text;
    sector : Text;
    logoUrl : Text;
    coverUrl : Text;
    createdAt : Common.Timestamp;
    followerCount : Nat;
    verified : Bool;
    website : Text;
    location : Text;
  };

  public type BusinessPagePost = {
    id : BusinessPagePostId;
    pageId : BusinessPageId;
    pageName : Text;
    pageLogoUrl : Text;
    text : Text;
    timestamp : Common.Timestamp;
    reactions : ReactionCounts;
    sector : Text;
  };

  public type ReactionCounts = {
    love : Nat;
    celebrate : Nat;
    thoughtful : Nat;
    clap : Nat;
    support : Nat;
  };

  public type BusinessAnalytics = {
    pageId : BusinessPageId;
    period : Text;
    impressions : Nat;
    profileVisits : Nat;
    followerGrowth : Nat;
    postReach : Nat;
    topPosts : [TopPost];
  };

  public type TopPost = {
    postId : BusinessPagePostId;
    text : Text;
    reach : Nat;
    reactions : Nat;
  };
};
