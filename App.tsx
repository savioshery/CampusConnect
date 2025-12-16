import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { LoginForm } from './components/LoginForm';
import { EventCard } from './components/EventCard';
import { EventForm } from './components/EventForm';
import { EventDetailsModal } from './components/EventDetailsModal';
import { User, CampusEvent } from './types';
import { getEvents, saveEvent, deleteEvent, joinEvent, toggleAttendance } from './services/mockData';
import { Plus, Search, Filter, Calendar, Building2 } from 'lucide-react';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [events, setEvents] = useState<CampusEvent[]>([]);
  
  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<CampusEvent | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<CampusEvent | null>(null);
  
  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterDate, setFilterDate] = useState('');
  const [filterOrganizer, setFilterOrganizer] = useState('ALL');

  useEffect(() => {
    // Load events on mount
    setEvents(getEvents());
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
    setEditingEvent(null);
    setSelectedEvent(null);
    setIsFormModalOpen(false);
    setIsDetailsModalOpen(false);
    // Reset filters
    setSearchTerm('');
    setFilterType('ALL');
    setFilterDate('');
    setFilterOrganizer('ALL');
  };

  const handleCreateEvent = () => {
    setEditingEvent(null);
    setIsFormModalOpen(true);
  };

  const handleEditEvent = (event: CampusEvent) => {
    setEditingEvent(event);
    setIsFormModalOpen(true);
  };

  const handleEventClick = (event: CampusEvent) => {
    setSelectedEvent(event);
    setIsDetailsModalOpen(true);
  };

  const handleDeleteEvent = (id: string) => {
    if (window.confirm('Are you sure you want to cancel this event?')) {
      const updated = deleteEvent(id);
      setEvents(updated);
    }
  };

  const handleSaveEvent = (event: CampusEvent) => {
    const updated = saveEvent(event);
    setEvents(updated);
  };

  const handleJoinEvent = (eventId: string) => {
    if (!user) return;
    const updatedEvents = joinEvent(eventId, user);
    setEvents(updatedEvents);
    
    // Update the currently selected event in the modal to reflect the new state
    const updatedEvent = updatedEvents.find(e => e.id === eventId);
    if (updatedEvent) {
      setSelectedEvent(updatedEvent);
    }
  };

  const handleToggleAttendance = (eventId: string, userId: string) => {
    const updatedEvents = toggleAttendance(eventId, userId);
    setEvents(updatedEvents);

    // Update the currently selected event in the modal
    const updatedEvent = updatedEvents.find(e => e.id === eventId);
    if (updatedEvent) {
      setSelectedEvent(updatedEvent);
    }
  };

  const handleShowPicker = (e: React.MouseEvent<HTMLInputElement>) => {
    try {
      if ('showPicker' in e.currentTarget) {
        e.currentTarget.showPicker();
      }
    } catch (error) {
      // Fallback
    }
  };

  // Get unique departments/organizers for the filter dropdown
  const organizers = Array.from(new Set(events.map(e => e.organizer))).sort();

  const filteredEvents = events.filter(event => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = event.title.toLowerCase().includes(searchLower) || 
                         event.description.toLowerCase().includes(searchLower) ||
                         event.location.toLowerCase().includes(searchLower);
                         
    const matchesType = filterType === 'ALL' || event.type === filterType;
    const matchesOrganizer = filterOrganizer === 'ALL' || event.organizer === filterOrganizer;
    const matchesDate = !filterDate || event.date === filterDate;

    return matchesSearch && matchesType && matchesOrganizer && matchesDate;
  });

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <Layout user={user} onLogout={handleLogout}>
      {/* Dashboard Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {user.role === 'ADMIN' ? 'Event Management Dashboard' : 'Upcoming Campus Events'}
          </h1>
          <p className="mt-1 text-gray-500">
            {user.role === 'ADMIN' 
              ? 'Create, edit and manage campus activities.' 
              : 'Browse and register for workshops, seminars, and more.'}
          </p>
        </div>
        
        {user.role === 'ADMIN' && (
          <button
            onClick={handleCreateEvent}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
          >
            <Plus className="h-5 w-5 mr-2" />
            Host New Event
          </button>
        )}
      </div>

      {/* Filters & Search */}
      <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-4 lg:space-y-0 lg:flex lg:gap-4">
        {/* Search Bar */}
        <div className="flex-grow relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out text-gray-900"
            placeholder="Search events by title, description or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        {/* Filters Container */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:w-auto min-w-0">
          
          {/* Date Filter */}
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-4 w-4 text-gray-400" />
            </div>
            <input 
                type="date"
                className="block w-full pl-9 pr-3 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg text-gray-900 bg-white [color-scheme:light]"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                onClick={handleShowPicker}
            />
          </div>

          {/* Category Filter */}
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-4 w-4 text-gray-400" />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="block w-full pl-9 pr-8 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg bg-white text-gray-900"
            >
              <option value="ALL">All Categories</option>
              <option value="WORKSHOP">Workshops</option>
              <option value="SEMINAR">Seminars</option>
              <option value="CULTURAL">Cultural</option>
              <option value="SPORTS">Sports</option>
            </select>
          </div>

          {/* Department Filter */}
          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Building2 className="h-4 w-4 text-gray-400" />
            </div>
            <select
              value={filterOrganizer}
              onChange={(e) => setFilterOrganizer(e.target.value)}
              className="block w-full pl-9 pr-8 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-lg bg-white text-gray-900"
            >
              <option value="ALL">All Departments</option>
              {organizers.map(org => (
                  <option key={org} value={org}>{org}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Event Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              user={user}
              onEdit={handleEditEvent}
              onDelete={handleDeleteEvent}
              onClick={handleEventClick}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                <Search className="h-12 w-12" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No events found</h3>
            <p className="mt-1 text-sm text-gray-500">
                We couldn't find any events matching your current filters.
            </p>
            <button 
                onClick={() => {
                    setSearchTerm('');
                    setFilterType('ALL');
                    setFilterDate('');
                    setFilterOrganizer('ALL');
                }}
                className="mt-4 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
                Clear all filters
            </button>
        </div>
      )}

      {/* Admin Form Modal */}
      {user.role === 'ADMIN' && (
        <EventForm
          isOpen={isFormModalOpen}
          onClose={() => setIsFormModalOpen(false)}
          onSave={handleSaveEvent}
          initialData={editingEvent}
        />
      )}

      {/* Details/Join/Attendance Modal */}
      <EventDetailsModal
        event={selectedEvent}
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        currentUser={user}
        onJoin={handleJoinEvent}
        onToggleAttendance={handleToggleAttendance}
      />
    </Layout>
  );
}

export default App;