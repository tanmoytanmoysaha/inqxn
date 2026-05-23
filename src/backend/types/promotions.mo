import Common "common";

module {
  public type PromotionId = Nat;

  public type AdStatus = {
    #active;
    #paused;
    #completed;
  };

  public type AdType = {
    #job;
    #event;
    #post;
    #general;
  };

  public type AdPromotion = {
    id : PromotionId;
    title : Text;
    description : Text;
    budget : Nat;
    spent : Nat;
    status : AdStatus;
    targetAudience : Text;
    duration : Nat;
    impressions : Nat;
    clicks : Nat;
    conversions : Nat;
    createdAt : Common.Timestamp;
    ownerId : Common.UserId;
    adType : AdType;
    ctaUrl : Text;
  };

  public type CreatePromotionArgs = {
    title : Text;
    description : Text;
    budget : Nat;
    targetAudience : Text;
    duration : Nat;
    adType : AdType;
    ctaUrl : Text;
  };
};
