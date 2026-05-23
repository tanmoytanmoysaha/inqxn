import Common "common";

module {
  public type Comment = {
    id : Nat;
    authorName : Text;
    text : Text;
    timestamp : Common.Timestamp;
  };

  public type ReactionType = {
    #love;
    #celebrate;
    #thoughtful;
    #clap;
    #support;
    #voteUp;
    #voteDown;
  };

  public type PostReactions = {
    love : Nat;
    celebrate : Nat;
    thoughtful : Nat;
    clap : Nat;
    support : Nat;
    voteUp : Nat;
    voteDown : Nat;
    rating : Nat;
    ratingCount : Nat;
  };

  public type Post = {
    id : Common.PostId;
    authorId : Common.UserId;
    authorName : Text;
    authorAvatar : Text;
    authorRole : Text;
    text : Text;
    timestamp : Common.Timestamp;
    likes : Nat;
    reactions : PostReactions;
    comments : [Comment];
    tags : [Text];
  };

  // Internal type tracking per-user reactions
  public type PostReactionsInternal = {
    postId : Common.PostId;
    userReactions : [(Common.UserId, Text)];
    counts : PostReactions;
  };
};
