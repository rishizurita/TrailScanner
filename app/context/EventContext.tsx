import React, { createContext, useContext, useState } from "react";

type Event = {
  id: number;
  name: string;
  date: string;
  place: string;
  members: string[];   // 👈 attendees list
};

type EventContextType = {
  createdEvents: Event[];
  addEvent: (event: Omit<Event, "id" | "members">) => void;
  addMember: (eventId: number, memberName: string) => void;
};

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider = ({ children }: { children: React.ReactNode }) => {
  const [createdEvents, setCreatedEvents] = useState<Event[]>([]);

  const addEvent = (event: Omit<Event, "id" | "members">) => {
    setCreatedEvents((prev) => [
      ...prev,
      { ...event, id: prev.length + 1, members: [] },
    ]);
  };

  const addMember = (eventId: number, memberName: string) => {
    setCreatedEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId
          ? { ...ev, members: [...ev.members, memberName] }
          : ev
      )
    );
  };

  return (
    <EventContext.Provider value={{ createdEvents, addEvent, addMember }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => {
  const context = useContext(EventContext);
  if (!context) throw new Error("useEvents must be used within EventProvider");
  return context;
};
