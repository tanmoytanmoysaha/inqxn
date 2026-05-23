import Common "common";

module {
  public type User = {
    id : Common.UserId;
    name : Text;
    bio : Text;
    avatar : Text;
    skills : [Text];
    earnings : Nat;
    isVerified : Bool;
    role : Text;
    company : Text;
    sector : Text;
    location : Text;
  };
};
