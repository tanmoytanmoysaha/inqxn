import WalletTypes "../types/wallet";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";

module {
  // ── Seed helpers ─────────────────────────────────────────────────────────

  public func seedBalances(balances : Map.Map<Common.UserId, Nat>) {
    // Demo user (id=1) starts with ₹1,245 represented as paise
    balances.add(1, 124500);
  };

  public func seedTransactions(
    txLog : List.List<WalletTypes.WalletTransaction>,
    nextId : { var value : Nat },
  ) {
    let demoTxs : [WalletTypes.WalletTransaction] = [
      {
        id = 0;
        userId = 1;
        txType = #earning;
        amount = 35000;
        status = #completed;
        timestamp = 1_700_000_000_000_000_000;
        description = "Advisory session: FinTech Strategy (60 min) with Rahul Gupta";
      },
      {
        id = 1;
        userId = 1;
        txType = #earning;
        amount = 25000;
        status = #completed;
        timestamp = 1_700_500_000_000_000_000;
        description = "Advisory session: Product Roadmap Review (30 min) with Priya Shah";
      },
      {
        id = 2;
        userId = 1;
        txType = #topup;
        amount = 50000;
        status = #completed;
        timestamp = 1_701_000_000_000_000_000;
        description = "Wallet top-up via Stripe";
      },
      {
        id = 3;
        userId = 1;
        txType = #earning;
        amount = 20000;
        status = #completed;
        timestamp = 1_701_500_000_000_000_000;
        description = "Advisory session: Fundraising Prep (45 min) with Ankit Verma";
      },
      {
        id = 4;
        userId = 1;
        txType = #withdrawal;
        amount = 30000;
        status = #completed;
        timestamp = 1_702_000_000_000_000_000;
        description = "Withdrawal to HDFC Bank ****4521";
      },
      {
        id = 5;
        userId = 1;
        txType = #earning;
        amount = 18000;
        status = #completed;
        timestamp = 1_702_500_000_000_000_000;
        description = "Advisory session: Go-to-Market Strategy (30 min) with Sneha Das";
      },
      {
        id = 6;
        userId = 1;
        txType = #earning;
        amount = 6500;
        status = #completed;
        timestamp = 1_703_000_000_000_000_000;
        description = "Know-How content revenue share — April";
      },
    ];
    for (tx in demoTxs.values()) {
      txLog.add(tx);
    };
    nextId.value := 7;
  };

  // ── Balance operations ────────────────────────────────────────────────────

  public func getBalance(
    balances : Map.Map<Common.UserId, Nat>,
    userId : Common.UserId,
  ) : Nat {
    switch (balances.get(userId)) {
      case (?bal) bal;
      case null 0;
    };
  };

  public func addFunds(
    balances : Map.Map<Common.UserId, Nat>,
    txLog : List.List<WalletTypes.WalletTransaction>,
    nextId : { var value : Nat },
    userId : Common.UserId,
    amount : Nat,
  ) : { #ok : WalletTypes.WalletTransaction; #err : Text } {
    if (amount == 0) {
      return #err("Amount must be greater than zero");
    };
    let current = getBalance(balances, userId);
    balances.add(userId, current + amount);
    let tx : WalletTypes.WalletTransaction = {
      id = nextId.value;
      userId;
      txType = #topup;
      amount;
      status = #completed;
      timestamp = Time.now();
      description = "Wallet top-up via Stripe";
    };
    nextId.value += 1;
    txLog.add(tx);
    #ok(tx);
  };

  public func requestWithdrawal(
    balances : Map.Map<Common.UserId, Nat>,
    txLog : List.List<WalletTypes.WalletTransaction>,
    nextId : { var value : Nat },
    userId : Common.UserId,
    amount : Nat,
  ) : { #ok : WalletTypes.WalletTransaction; #err : Text } {
    if (amount == 0) {
      return #err("Amount must be greater than zero");
    };
    let current = getBalance(balances, userId);
    if (current < amount) {
      return #err("Insufficient balance");
    };
    balances.add(userId, current - amount);
    let tx : WalletTypes.WalletTransaction = {
      id = nextId.value;
      userId;
      txType = #withdrawal;
      amount;
      status = #pending;
      timestamp = Time.now();
      description = "Withdrawal request — processing 1–2 business days";
    };
    nextId.value += 1;
    txLog.add(tx);
    #ok(tx);
  };

  public func getTransactionHistory(
    txLog : List.List<WalletTypes.WalletTransaction>,
    userId : Common.UserId,
  ) : [WalletTypes.WalletTransaction] {
    let userTxs = txLog.filter(func(tx) { tx.userId == userId });
    // Sort by timestamp descending (most recent first)
    let sorted = userTxs.sort(func(a, b) { Int.compare(b.timestamp, a.timestamp) });
    sorted.toArray();
  };
};
