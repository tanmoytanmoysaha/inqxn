import StartupLib "../lib/startup";
import StartupTypes "../types/startup";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";

mixin (
  startupRatings : List.List<StartupTypes.StartupRating>,
  startupRatingSummaries : Map.Map<StartupTypes.StartupId, StartupTypes.StartupRatingSummary>,
  nextRatingId : { var value : Nat },
) {
  public shared ({ caller = _ }) func rateStartup(
    startupId : StartupTypes.StartupId,
    startupName : Text,
    raterName : Text,
    traction : Nat,
    team : Nat,
    market : Nat,
    product : Nat,
    funding : Nat,
    comment : Text,
  ) : async StartupTypes.StartupRating {
    StartupLib.rateStartup(
      startupRatings,
      startupRatingSummaries,
      nextRatingId,
      startupId,
      startupName,
      1,
      raterName,
      traction,
      team,
      market,
      product,
      funding,
      comment,
    );
  };

  public query func getStartupRatings(startupId : StartupTypes.StartupId) : async [StartupTypes.StartupRating] {
    StartupLib.getRatings(startupRatings, startupId);
  };

  public query func getStartupRating(startupId : StartupTypes.StartupId) : async ?StartupTypes.StartupRatingSummary {
    StartupLib.getRating(startupRatingSummaries, startupId);
  };

  public query func getAllStartupRatings() : async [StartupTypes.StartupRatingSummary] {
    StartupLib.getAllSummaries(startupRatingSummaries);
  };
};
