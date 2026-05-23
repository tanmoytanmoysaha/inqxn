import Common "common";

module {
  public type Message = {
    id : Common.MessageId;
    senderId : Common.UserId;
    senderName : Text;
    text : Text;
    timestamp : Common.Timestamp;
    isOwn : Bool;
  };

  public type Conversation = {
    id : Common.ConversationId;
    participantName : Text;
    participantAvatar : Text;
    participantRole : Text;
    lastMessage : Text;
    lastMessageTime : Common.Timestamp;
    unreadCount : Nat;
    messages : [Message];
  };
};
