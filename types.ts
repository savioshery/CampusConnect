export type Role = 'ADMIN' | 'STUDENT';

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  avatar?: string;
}

export interface Registration {
  userId: string;
  userName: string;
  registeredAt: string;
  attended: boolean;
}

export type EventType = 'WORKSHOP' | 'SEMINAR' | 'CULTURAL' | 'SPORTS';

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO string
  time: string;
  location: string;
  organizer: string;
  type: EventType;
  imageUrl: string;
  attendeeCount: number;
  registrations: Registration[];
}
