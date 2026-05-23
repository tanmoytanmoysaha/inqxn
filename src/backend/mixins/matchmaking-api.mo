import MatchLib "../lib/matchmaking";
import MatchTypes "../types/matchmaking";
import Common "../types/common";
import List "mo:core/List";
import Set "mo:core/Set";

mixin (
  acceptedMatches : List.List<MatchTypes.Match>,
  rejectedProfiles : Set.Set<Common.ProfileId>,
) {
  public query func getMatchProfiles() : async [MatchTypes.Profile] {
    MatchLib.getMatchProfiles(rejectedProfiles);
  };

  public query func getMatches() : async [MatchTypes.Match] {
    MatchLib.getMatches(acceptedMatches);
  };

  public func addMatch(profileId : Common.ProfileId) : async () {
    MatchLib.addMatch(acceptedMatches, profileId);
  };

  public func rejectProfile(profileId : Common.ProfileId) : async () {
    MatchLib.rejectProfile(rejectedProfiles, profileId);
  };
};
