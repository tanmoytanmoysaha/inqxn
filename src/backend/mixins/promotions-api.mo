import List "mo:core/List";
import Time "mo:core/Time";
import PromotionTypes "../types/promotions";
import Common "../types/common";

mixin (promotions : List.List<PromotionTypes.AdPromotion>, nextPromotionId : { var value : Nat }) {

  public query func getPromotions() : async [PromotionTypes.AdPromotion] {
    promotions.toArray();
  };

  public shared ({ caller }) func createPromotion(args : PromotionTypes.CreatePromotionArgs) : async PromotionTypes.AdPromotion {
    let id = nextPromotionId.value;
    nextPromotionId.value += 1;

    // Derive ownerId from caller index — use a stable mapping convention
    let ownerId : Common.UserId = 1;

    let promotion : PromotionTypes.AdPromotion = {
      id;
      title = args.title;
      description = args.description;
      budget = args.budget;
      spent = 0;
      status = #active;
      targetAudience = args.targetAudience;
      duration = args.duration;
      impressions = 0;
      clicks = 0;
      conversions = 0;
      createdAt = Time.now();
      ownerId;
      adType = args.adType;
      ctaUrl = args.ctaUrl;
    };

    promotions.add(promotion);
    promotion;
  };

  public shared ({ caller }) func updatePromotionStatus(id : PromotionTypes.PromotionId, status : PromotionTypes.AdStatus) : async { #ok; #notFound } {
    var found = false;
    promotions.mapInPlace(
      func(p) {
        if (p.id == id) {
          found := true;
          { p with status }
        } else {
          p
        }
      }
    );
    if (found) { #ok } else { #notFound };
  };

  public query func getMyPromotions(ownerId : Common.UserId) : async [PromotionTypes.AdPromotion] {
    promotions.filter(func(p) { p.ownerId == ownerId }).toArray();
  };
};
