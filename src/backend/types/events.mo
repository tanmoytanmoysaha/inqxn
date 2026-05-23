module {
  public type Event = {
    id : Text;
    title : Text;
    organizer : Text;
    organizerAvatar : Text;
    date : Text;
    time : Text;
    location : Text;
    isOnline : Bool;
    category : Text; // Networking | Workshop | Hackathon | Summit | Pitch
    description : Text;
    attendees : Nat;
    maxAttendees : Nat;
    price : Text;
    isRSVPed : Bool;
    tags : [Text];
  };
};
