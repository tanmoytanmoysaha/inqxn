import UserLib "../lib/user";
import UserTypes "../types/user";

mixin () {
  public query func getDemoUser() : async UserTypes.User {
    UserLib.getDemoUser();
  };
};
