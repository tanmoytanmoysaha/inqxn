import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import PollTypes "../types/polls";

mixin (polls : List.List<PollTypes.Poll>, nextPollId : { var value : Nat }) {

  public shared func createPoll(question : Text, options : [Text]) : async PollTypes.Poll {
    let id = "poll-" # debug_show (nextPollId.value);
    nextPollId.value += 1;
    let pollOptions : [PollTypes.PollOption] = options.mapEntries<Text, PollTypes.PollOption>(
      func(optText, i) {
        { id = "opt-" # debug_show i; text = optText; votes = 0 }
      }
    );
    let poll : PollTypes.Poll = {
      id;
      creatorId = "user-1";
      creatorName = "You";
      question;
      options = pollOptions;
      voters = [];
      status = "open";
      createdAt = Time.now();
    };
    polls.add(poll);
    poll;
  };

  public query func getPolls() : async [PollTypes.Poll] {
    polls.toArray();
  };

  public shared func votePoll(pollId : Text, optionId : Text, voterName : Text) : async Bool {
    switch (polls.find(func(p) { p.id == pollId })) {
      case null { false };
      case (?p) {
        if (p.status == "closed") { return false };
        let alreadyVoted = p.voters.any(func(v : Text) : Bool { v == voterName });
        if (alreadyVoted) { return false };
        polls.mapInPlace(
          func(poll) {
            if (poll.id == pollId) {
              let updatedOptions = poll.options.map(
                func(opt : PollTypes.PollOption) : PollTypes.PollOption {
                  if (opt.id == optionId) { { opt with votes = opt.votes + 1 } } else { opt }
                }
              );
              { poll with options = updatedOptions; voters = poll.voters.concat([voterName]) }
            } else { poll }
          }
        );
        true;
      };
    };
  };

  public shared func closePoll(pollId : Text) : async Bool {
    var found = false;
    polls.mapInPlace(
      func(p) {
        if (p.id == pollId) {
          found := true;
          { p with status = "closed" }
        } else { p }
      }
    );
    found;
  };
};
