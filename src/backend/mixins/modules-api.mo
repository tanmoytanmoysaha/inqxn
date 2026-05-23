import ModulesLib "../lib/modules";
import ModuleTypes "../types/modules";

mixin () {
  public query func getModules() : async [ModuleTypes.AppModule] {
    ModulesLib.getModules();
  };
};
