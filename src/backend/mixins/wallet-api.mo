import WalletLib "../lib/wallet";
import WalletTypes "../types/wallet";
import Common "../types/common";
import Map "mo:core/Map";
import List "mo:core/List";

mixin (
  walletBalances : Map.Map<Common.UserId, Nat>,
  walletTxLog : List.List<WalletTypes.WalletTransaction>,
  nextWalletTxId : { var value : Nat },
) {
  public query func getWalletBalance(userId : Common.UserId) : async Nat {
    WalletLib.getBalance(walletBalances, userId);
  };

  public func addFunds(
    userId : Common.UserId,
    amount : Nat,
  ) : async { #ok : WalletTypes.WalletTransaction; #err : Text } {
    WalletLib.addFunds(walletBalances, walletTxLog, nextWalletTxId, userId, amount);
  };

  public func requestWithdrawal(
    userId : Common.UserId,
    amount : Nat,
  ) : async { #ok : WalletTypes.WalletTransaction; #err : Text } {
    WalletLib.requestWithdrawal(walletBalances, walletTxLog, nextWalletTxId, userId, amount);
  };

  public query func getTransactionHistory(userId : Common.UserId) : async [WalletTypes.WalletTransaction] {
    WalletLib.getTransactionHistory(walletTxLog, userId);
  };
};
