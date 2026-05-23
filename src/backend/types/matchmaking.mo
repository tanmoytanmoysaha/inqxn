import Common "common";

module {
  public type Profile = {
    id : Common.ProfileId;
    name : Text;
    role : Text;
    company : Text;
    sector : Text;
    location : Text;
    avatar : Text;
    bio : Text;
    skills : [Text];
    lookingFor : Text;
  };

  public type Match = {
    profileId : Common.ProfileId;
    name : Text;
    role : Text;
    company : Text;
    sector : Text;
    avatar : Text;
    matchedAt : Common.Timestamp;
  };
};
