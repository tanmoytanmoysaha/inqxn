import Common "common";

module {
  public type TransactionId = Nat;

  public type TransactionType = {
    #topup;
    #withdrawal;
    #earning;
  };

  public type TransactionStatus = {
    #pending;
    #completed;
    #failed;
  };

  public type WalletTransaction = {
    id : TransactionId;
    userId : Common.UserId;
    txType : TransactionType;
    amount : Nat;
    status : TransactionStatus;
    timestamp : Common.Timestamp;
    description : Text;
  };
};
