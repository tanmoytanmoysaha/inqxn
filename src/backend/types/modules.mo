import Common "common";

module {
  public type AppModule = {
    id : Common.ModuleId;
    name : Text;
    icon : Text;
    description : Text;
    category : Text;
    isActive : Bool;
    comingSoon : Bool;
  };
};
