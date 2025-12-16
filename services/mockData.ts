import { CampusEvent, User, Registration } from '../types';

const EVENTS_STORAGE_KEY = 'campus_connect_events';
const USERS_STORAGE_KEY = 'campus_connect_users';

// Helper interface for stored users with passwords
interface StoredUser extends User {
  password?: string;
}

const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: '1',
    title: 'AI in 2024: The Future of Tech',
    description: 'Join us for an insightful seminar on the rapid advancements in Artificial Intelligence and how it shapes our future job market.',
    date: '2024-05-15',
    time: '10:00 AM',
    location: 'Main Auditorium',
    organizer: 'Computer Science Dept',
    type: 'SEMINAR',
    imageUrl: 'https://picsum.photos/id/1/800/400',
    attendeeCount: 120,
    registrations: [],
  },
  {
    id: '2',
    title: 'Annual Cultural Fest',
    description: 'A vibrant celebration of music, dance, and art. Showcase your talents or just come to enjoy the show!',
    date: '2024-06-01',
    time: '04:00 PM',
    location: 'Campus Grounds',
    organizer: 'Student Council',
    type: 'CULTURAL',
    imageUrl: 'https://picsum.photos/id/2/800/400',
    attendeeCount: 450,
    registrations: [],
  },
  {
    id: '3',
    title: 'Web Development Bootcamp',
    description: 'A hands-on workshop learning React, Tailwind, and Node.js. Bring your laptops!',
    date: '2024-05-20',
    time: '09:00 AM',
    location: 'Lab 3',
    organizer: 'Coding Club',
    type: 'WORKSHOP',
    imageUrl: 'https://picsum.photos/id/3/800/400',
    attendeeCount: 45,
    registrations: [],
  },
  {
    id: '4',
    title: 'Inter-College Basketball Finals',
    description: 'Cheer for our home team as they face off against State University in the finals.',
    date: '2024-05-25',
    time: '05:30 PM',
    location: 'Sports Complex',
    organizer: 'Sports Dept',
    type: 'SPORTS',
    imageUrl: 'https://picsum.photos/id/4/800/400',
    attendeeCount: 300,
    registrations: [],
  },
];

const INITIAL_USERS: StoredUser[] = [
  {
    id: 'u1',
    username: 'admin',
    name: 'Dr. Sarah Smith',
    role: 'ADMIN',
    avatar: 'https://picsum.photos/id/64/200/200',
    password: 'password'
  },
  {
    id: 'u2',
    username: 'student',
    name: 'Alex Johnson',
    role: 'STUDENT',
    avatar: 'https://picsum.photos/id/65/200/200',
    password: 'password'
  },
  {
    id: 'u3',
    username: 'student2',
    name: 'Emily Davis',
    role: 'STUDENT',
    avatar: 'https://picsum.photos/id/66/200/200',
    password: 'password'
  },
];

const getStoredUsers = (): StoredUser[] => {
  const stored = localStorage.getItem(USERS_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(INITIAL_USERS));
  return INITIAL_USERS;
};

export const authenticateUser = (username: string, password: string): User | null => {
  const users = getStoredUsers();
  // Check against stored users
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    const { password: _, ...safeUser } = user;
    return safeUser;
  }
  return null;
};

export const registerUser = (userData: Omit<User, 'id' | 'avatar'>, password: string): User => {
  const users = getStoredUsers();
  
  if (users.some(u => u.username === userData.username)) {
    throw new Error('Username already taken');
  }

  const newUser: StoredUser = {
    id: crypto.randomUUID(),
    ...userData,
    password,
    avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=random`,
  };

  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  const { password: _, ...safeUser } = newUser;
  return safeUser;
};

export const getEvents = (): CampusEvent[] => {
  const stored = localStorage.getItem(EVENTS_STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(INITIAL_EVENTS));
  return INITIAL_EVENTS;
};

export const saveEvent = (event: CampusEvent): CampusEvent[] => {
  const events = getEvents();
  const index = events.findIndex((e) => e.id === event.id);
  
  // Ensure registrations exist if it's a new object being saved without them
  if (!event.registrations) {
    event.registrations = [];
  }

  let newEvents;
  if (index >= 0) {
    // Preserve existing registrations if not passed in the update (though usually we pass the whole object)
    const existing = events[index];
    event.registrations = event.registrations || existing.registrations || [];
    
    newEvents = [...events];
    newEvents[index] = event;
  } else {
    newEvents = [event, ...events];
  }
  
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(newEvents));
  return newEvents;
};

export const deleteEvent = (id: string): CampusEvent[] => {
  const events = getEvents();
  const newEvents = events.filter((e) => e.id !== id);
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(newEvents));
  return newEvents;
};

export const joinEvent = (eventId: string, user: User): CampusEvent[] => {
  const events = getEvents();
  const index = events.findIndex(e => e.id === eventId);
  
  if (index === -1) return events;

  const event = events[index];
  
  // Check if already registered
  if (event.registrations.some(r => r.userId === user.id)) {
    return events;
  }

  const newRegistration: Registration = {
    userId: user.id,
    userName: user.name,
    registeredAt: new Date().toISOString(),
    attended: false
  };

  const updatedEvent = {
    ...event,
    attendeeCount: event.attendeeCount + 1,
    registrations: [...event.registrations, newRegistration]
  };

  const newEvents = [...events];
  newEvents[index] = updatedEvent;
  
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(newEvents));
  return newEvents;
};

export const toggleAttendance = (eventId: string, userId: string): CampusEvent[] => {
  const events = getEvents();
  const index = events.findIndex(e => e.id === eventId);
  
  if (index === -1) return events;

  const event = events[index];
  const updatedRegistrations = event.registrations.map(reg => {
    if (reg.userId === userId) {
      return { ...reg, attended: !reg.attended };
    }
    return reg;
  });

  const updatedEvent = {
    ...event,
    registrations: updatedRegistrations
  };

  const newEvents = [...events];
  newEvents[index] = updatedEvent;
  
  localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(newEvents));
  return newEvents;
};

// Exporting MOCK_USERS for compatibility if needed, but safe to remove if unused
export const MOCK_USERS: User[] = INITIAL_USERS.map(({password, ...u}) => u);
