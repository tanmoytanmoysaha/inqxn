import Common "common";

module {
  public type ChatMessage = {
    id : Text;
    senderId : Text;
    senderName : Text;
    text : Text;
    timestamp : Common.Timestamp;
  };

  public type LiveSession = {
    id : Text;
    hostId : Text;
    hostName : Text;
    title : Text;
    status : Text; // "live" or "ended"
    startTime : Common.Timestamp;
    viewerCount : Nat;
    chatMessages : [ChatMessage];
  };
};
