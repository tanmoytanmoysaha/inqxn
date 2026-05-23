import Common "common";

module {
  public type PollOption = {
    id : Text;
    text : Text;
    votes : Nat;
  };

  public type Poll = {
    id : Text;
    creatorId : Text;
    creatorName : Text;
    question : Text;
    options : [PollOption];
    voters : [Text]; // list of voterName / userId strings
    status : Text; // "open" or "closed"
    createdAt : Common.Timestamp;
  };
};
