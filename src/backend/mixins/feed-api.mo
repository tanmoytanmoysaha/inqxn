import FeedLib "../lib/feed";
import FeedTypes "../types/feed";
import Common "../types/common";
import Map "mo:core/Map";

mixin (postReactions : Map.Map<Common.PostId, FeedTypes.PostReactionsInternal>) {
  public query func getPosts() : async [FeedTypes.Post] {
    FeedLib.getPosts();
  };

  public shared ({ caller = _ }) func reactToPost(postId : Common.PostId, reactionType : Text) : async FeedTypes.PostReactions {
    FeedLib.reactToPost(postReactions, postId, 1, reactionType);
  };

  public query func getPostReactions(postId : Common.PostId) : async FeedTypes.PostReactions {
    FeedLib.getPostReactions(postReactions, postId);
  };
};
