import MessagingLib "../lib/messaging";
import MessagingTypes "../types/messaging";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (conversations : List.List<MessagingTypes.Conversation>, nextMsgId : { var value : Nat }) {
  public query func getConversations() : async [MessagingTypes.Conversation] {
    let seeded = MessagingLib.getConversations();
    // Return stable list if populated, otherwise return seeded demo data
    if (conversations.size() == 0) {
      seeded;
    } else {
      conversations.toArray();
    };
  };

  public query func getMessages(conversationId : Nat) : async [MessagingTypes.Message] {
    // Check stable conversations first
    let stableConv = conversations.find(func(c) { c.id == conversationId });
    switch (stableConv) {
      case (?conv) { conv.messages };
      case null {
        // Fall back to seeded data
        let seeded = MessagingLib.getConversations();
        let convOpt = seeded.find(func(c) { c.id == conversationId });
        switch (convOpt) {
          case (?conv) { conv.messages };
          case null { [] };
        };
      };
    };
  };

  public shared ({ caller = _ }) func sendMessage(conversationId : Nat, text : Text) : async Bool {
    // Find in stable state, if not found seed from demo data
    let existing = conversations.find(func(c) { c.id == conversationId });
    let conv = switch (existing) {
      case (?c) { c };
      case null {
        let seeded = MessagingLib.getConversations();
        let seededConv = seeded.find(func(c) { c.id == conversationId });
        switch (seededConv) {
          case (?c) {
            // Seed this conversation into stable state
            conversations.add(c);
            c;
          };
          case null { return false };
        };
      };
    };

    nextMsgId.value += 1;
    let newMsg : MessagingTypes.Message = {
      id = nextMsgId.value;
      senderId = 1; // demo user id
      senderName = "Arjun Mehta";
      text = text;
      timestamp = Time.now();
      isOwn = true;
    };

    let updatedMessages = conv.messages.concat([newMsg]);
    let updatedConv : MessagingTypes.Conversation = {
      conv with
      messages = updatedMessages;
      lastMessage = text;
      lastMessageTime = Time.now();
    };

    // Replace or add conversation in stable list
    let idx = conversations.findIndex(func(c) { c.id == conversationId });
    switch (idx) {
      case (?i) { conversations.put(i, updatedConv) };
      case null { conversations.add(updatedConv) };
    };

    true;
  };
};
