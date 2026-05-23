import List "mo:core/List";
import Time "mo:core/Time";
import LiveTypes "../types/live";

mixin (liveSessions : List.List<LiveTypes.LiveSession>, nextLiveId : { var value : Nat }) {

  public shared func createLiveSession(title : Text) : async LiveTypes.LiveSession {
    let id = "live-" # debug_show (nextLiveId.value);
    nextLiveId.value += 1;
    let session : LiveTypes.LiveSession = {
      id;
      hostId = "user-1";
      hostName = "You";
      title;
      status = "live";
      startTime = Time.now();
      viewerCount = 0;
      chatMessages = [];
    };
    liveSessions.add(session);
    session;
  };

  public query func getLiveSessions() : async [LiveTypes.LiveSession] {
    liveSessions.toArray();
  };

  public shared func endLiveSession(sessionId : Text) : async Bool {
    var found = false;
    liveSessions.mapInPlace(
      func(s) {
        if (s.id == sessionId) {
          found := true;
          { s with status = "ended" }
        } else { s }
      }
    );
    found;
  };

  public shared func sendLiveChat(sessionId : Text, senderName : Text, text : Text) : async Bool {
    var found = false;
    liveSessions.mapInPlace(
      func(s) {
        if (s.id == sessionId and s.status == "live") {
          found := true;
          let msgId = "msg-" # debug_show (s.chatMessages.size());
          let newMsg : LiveTypes.ChatMessage = {
            id = msgId;
            senderId = "user-1";
            senderName;
            text;
            timestamp = Time.now();
          };
          { s with chatMessages = s.chatMessages.concat([newMsg]) }
        } else { s }
      }
    );
    found;
  };

  public query func getLiveChatMessages(sessionId : Text) : async [LiveTypes.ChatMessage] {
    switch (liveSessions.find(func(s) { s.id == sessionId })) {
      case (?s) { s.chatMessages };
      case null { [] };
    };
  };
};
