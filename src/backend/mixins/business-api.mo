import BusinessLib "../lib/business";
import BusinessTypes "../types/business";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";

mixin (
  businessPages : List.List<BusinessTypes.BusinessPage>,
  nextBusinessPageId : { var value : Nat },
  businessPagePosts : List.List<BusinessTypes.BusinessPagePost>,
  nextBusinessPagePostId : { var value : Nat },
  businessFollowers : Map.Map<Common.UserId, Set.Set<BusinessTypes.BusinessPageId>>,
) {
  public query func getBusinessPages(sector : ?Text) : async [BusinessTypes.BusinessPage] {
    BusinessLib.getPages(businessPages, sector);
  };

  public query func getBusinessPage(pageId : BusinessTypes.BusinessPageId) : async ?BusinessTypes.BusinessPage {
    BusinessLib.getPage(businessPages, pageId);
  };

  public shared ({ caller = _ }) func createBusinessPage(
    name : Text,
    tagline : Text,
    about : Text,
    sector : Text,
    logoUrl : Text,
    coverUrl : Text,
    website : Text,
    location : Text,
  ) : async BusinessTypes.BusinessPage {
    BusinessLib.createPage(businessPages, nextBusinessPageId, 1, name, tagline, about, sector, logoUrl, coverUrl, website, location);
  };

  public shared ({ caller = _ }) func updateBusinessPage(
    pageId : BusinessTypes.BusinessPageId,
    name : Text,
    tagline : Text,
    about : Text,
    sector : Text,
    website : Text,
    location : Text,
  ) : async Bool {
    BusinessLib.updatePage(businessPages, pageId, 1, name, tagline, about, sector, website, location);
  };

  public shared ({ caller = _ }) func followBusinessPage(pageId : BusinessTypes.BusinessPageId) : async Bool {
    BusinessLib.followPage(businessPages, businessFollowers, pageId, 1);
  };

  public shared ({ caller = _ }) func unfollowBusinessPage(pageId : BusinessTypes.BusinessPageId) : async Bool {
    BusinessLib.unfollowPage(businessPages, businessFollowers, pageId, 1);
  };

  public query func getBusinessPagePosts(pageId : BusinessTypes.BusinessPageId) : async [BusinessTypes.BusinessPagePost] {
    BusinessLib.getPagePosts(businessPagePosts, pageId);
  };

  public shared ({ caller = _ }) func createBusinessPagePost(
    pageId : BusinessTypes.BusinessPageId,
    text : Text,
  ) : async BusinessTypes.BusinessPagePost {
    BusinessLib.createPagePost(businessPagePosts, nextBusinessPagePostId, businessPages, pageId, 1, text);
  };

  public query func getBusinessAnalytics(pageId : BusinessTypes.BusinessPageId, period : Text) : async ?BusinessTypes.BusinessAnalytics {
    BusinessLib.getAnalytics(businessPages, businessPagePosts, pageId, period);
  };
};
