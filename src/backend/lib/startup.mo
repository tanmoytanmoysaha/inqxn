import Types "../types/startup";
import Common "../types/common";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";

module {
  public func seedRatings(ratings : List.List<Types.StartupRating>, nextId : { var value : Nat }) {
    ratings.add({
      id = 0;
      startupId = "exchange-0";
      startupName = "Zerodha Next-Gen";
      ratedBy = 2;
      raterName = "Rohit Bansal";
      traction = 9;
      team = 10;
      market = 9;
      product = 9;
      funding = 8;
      overallScore = 9;
      comment = "Exceptional product-market fit. Zerodha has redefined retail investing in India. Team execution is world-class.";
      createdAt = 1_714_000_000_000_000_000;
    });

    ratings.add({
      id = 1;
      startupId = "exchange-0";
      startupName = "Zerodha Next-Gen";
      ratedBy = 3;
      raterName = "Priya Sharma";
      traction = 8;
      team = 9;
      market = 10;
      product = 8;
      funding = 7;
      overallScore = 8;
      comment = "Strong fundamentals. The market opportunity in Indian retail investing is massive. Product UX could be more Gen Z-friendly.";
      createdAt = 1_713_900_000_000_000_000;
    });

    ratings.add({
      id = 2;
      startupId = "exchange-1";
      startupName = "PhysicsWallah";
      ratedBy = 4;
      raterName = "Amit Agarwal";
      traction = 10;
      team = 9;
      market = 10;
      product = 9;
      funding = 8;
      overallScore = 9;
      comment = "Phenomenal traction and brand loyalty. Democratizing education at scale. The EdTech market in India is theirs to lose.";
      createdAt = 1_713_800_000_000_000_000;
    });

    ratings.add({
      id = 3;
      startupId = "exchange-2";
      startupName = "Ola Electric";
      ratedBy = 5;
      raterName = "Vikram Nair";
      traction = 7;
      team = 8;
      market = 10;
      product = 7;
      funding = 9;
      overallScore = 8;
      comment = "Big market, strong funding. Product quality issues need resolution. If they fix execution, this is a 10x company.";
      createdAt = 1_713_700_000_000_000_000;
    });

    ratings.add({
      id = 4;
      startupId = "exchange-3";
      startupName = "Groww";
      ratedBy = 6;
      raterName = "Sneha Reddy";
      traction = 9;
      team = 9;
      market = 9;
      product = 10;
      funding = 8;
      overallScore = 9;
      comment = "Best-in-class UX in Indian FinTech. Groww has nailed the first-time investor experience. Retention metrics must be impressive.";
      createdAt = 1_713_600_000_000_000_000;
    });

    nextId.value := 5;
  };

  public func seedSummaries(summaries : Map.Map<Types.StartupId, Types.StartupRatingSummary>) {
    summaries.add(
      "exchange-0",
      {
        startupId = "exchange-0";
        startupName = "Zerodha Next-Gen";
        avgTraction = 9;
        avgTeam = 10;
        avgMarket = 9;
        avgProduct = 9;
        avgFunding = 8;
        avgOverall = 9;
        totalRatings = 2;
        sector = "FinTech";
        stage = "Growth";
        valuation = ?45_000_000_000;
        revenueMultiple = ?12;
      },
    );
    summaries.add(
      "exchange-1",
      {
        startupId = "exchange-1";
        startupName = "PhysicsWallah";
        avgTraction = 10;
        avgTeam = 9;
        avgMarket = 10;
        avgProduct = 9;
        avgFunding = 8;
        avgOverall = 9;
        totalRatings = 1;
        sector = "EdTech";
        stage = "Series C";
        valuation = ?25_000_000_000;
        revenueMultiple = ?8;
      },
    );
    summaries.add(
      "exchange-2",
      {
        startupId = "exchange-2";
        startupName = "Ola Electric";
        avgTraction = 7;
        avgTeam = 8;
        avgMarket = 10;
        avgProduct = 7;
        avgFunding = 9;
        avgOverall = 8;
        totalRatings = 1;
        sector = "CleanTech";
        stage = "Series D";
        valuation = ?60_000_000_000;
        revenueMultiple = ?15;
      },
    );
    summaries.add(
      "exchange-3",
      {
        startupId = "exchange-3";
        startupName = "Groww";
        avgTraction = 9;
        avgTeam = 9;
        avgMarket = 9;
        avgProduct = 10;
        avgFunding = 8;
        avgOverall = 9;
        totalRatings = 1;
        sector = "FinTech";
        stage = "Series E";
        valuation = ?30_000_000_000;
        revenueMultiple = ?10;
      },
    );
  };

  public func rateStartup(
    ratings : List.List<Types.StartupRating>,
    summaries : Map.Map<Types.StartupId, Types.StartupRatingSummary>,
    nextId : { var value : Nat },
    startupId : Types.StartupId,
    startupName : Text,
    ratedBy : Common.UserId,
    raterName : Text,
    traction : Nat,
    team : Nat,
    market : Nat,
    product : Nat,
    funding : Nat,
    comment : Text,
  ) : Types.StartupRating {
    let overall = (traction + team + market + product + funding) / 5;
    let rating : Types.StartupRating = {
      id = nextId.value;
      startupId;
      startupName;
      ratedBy;
      raterName;
      traction;
      team;
      market;
      product;
      funding;
      overallScore = overall;
      comment;
      createdAt = Time.now();
    };
    ratings.add(rating);
    nextId.value += 1;
    recomputeSummary(ratings, summaries, startupId, startupName);
    rating;
  };

  public func getRatings(ratings : List.List<Types.StartupRating>, startupId : Types.StartupId) : [Types.StartupRating] {
    ratings.filter(func(r) { r.startupId == startupId }).toArray();
  };

  public func getRating(summaries : Map.Map<Types.StartupId, Types.StartupRatingSummary>, startupId : Types.StartupId) : ?Types.StartupRatingSummary {
    summaries.get(startupId);
  };

  public func getAllSummaries(summaries : Map.Map<Types.StartupId, Types.StartupRatingSummary>) : [Types.StartupRatingSummary] {
    summaries.values().toArray();
  };

  func recomputeSummary(
    ratings : List.List<Types.StartupRating>,
    summaries : Map.Map<Types.StartupId, Types.StartupRatingSummary>,
    startupId : Types.StartupId,
    startupName : Text,
  ) {
    let filtered = ratings.filter(func(r) { r.startupId == startupId });
    let count = filtered.size();
    if (count == 0) return;
    let sumTraction = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.traction });
    let sumTeam = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.team });
    let sumMarket = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.market });
    let sumProduct = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.product });
    let sumFunding = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.funding });
    let sumOverall = filtered.foldLeft(0, func(acc : Nat, r : Types.StartupRating) : Nat { acc + r.overallScore });
    let existing = summaries.get(startupId);
    let newSummary : Types.StartupRatingSummary = {
      startupId;
      startupName;
      avgTraction = sumTraction / count;
      avgTeam = sumTeam / count;
      avgMarket = sumMarket / count;
      avgProduct = sumProduct / count;
      avgFunding = sumFunding / count;
      avgOverall = sumOverall / count;
      totalRatings = count;
      sector = switch (existing) { case (?e) { e.sector }; case null { "Unknown" } };
      stage = switch (existing) { case (?e) { e.stage }; case null { "Unknown" } };
      valuation = switch (existing) { case (?e) { e.valuation }; case null { null } };
      revenueMultiple = switch (existing) { case (?e) { e.revenueMultiple }; case null { null } };
    };
    summaries.add(startupId, newSummary);
  };
};
