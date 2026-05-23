import Common "common";

module {
  public type StartupId = Text;

  public type StartupRating = {
    id : Nat;
    startupId : StartupId;
    startupName : Text;
    ratedBy : Common.UserId;
    raterName : Text;
    traction : Nat;
    team : Nat;
    market : Nat;
    product : Nat;
    funding : Nat;
    overallScore : Nat;
    comment : Text;
    createdAt : Common.Timestamp;
  };

  public type StartupRatingSummary = {
    startupId : StartupId;
    startupName : Text;
    avgTraction : Nat;
    avgTeam : Nat;
    avgMarket : Nat;
    avgProduct : Nat;
    avgFunding : Nat;
    avgOverall : Nat;
    totalRatings : Nat;
    sector : Text;
    stage : Text;
    valuation : ?Nat;
    revenueMultiple : ?Nat;
  };
};
