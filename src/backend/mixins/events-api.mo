import EventsLib "../lib/events";
import EventTypes "../types/events";
import Set "mo:core/Set";

mixin (rsvpedEvents : Set.Set<Text>) {
  public query func getEvents() : async [EventTypes.Event] {
    EventsLib.getEvents();
  };

  public shared ({ caller = _ }) func rsvpEvent(eventId : Text) : async () {
    if (rsvpedEvents.contains(eventId)) {
      rsvpedEvents.remove(eventId);
    } else {
      rsvpedEvents.add(eventId);
    };
  };
};
