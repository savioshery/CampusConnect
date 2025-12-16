import React from 'react';
import { CampusEvent, User } from '../types';
import { Calendar, MapPin, Clock, Users, Edit2, Trash2 } from 'lucide-react';

interface EventCardProps {
  event: CampusEvent;
  user: User;
  onEdit: (event: CampusEvent) => void;
  onDelete: (id: string) => void;
  onClick: (event: CampusEvent) => void;
}

const typeColors: Record<string, string> = {
  WORKSHOP: 'bg-blue-100 text-blue-700',
  SEMINAR: 'bg-purple-100 text-purple-700',
  CULTURAL: 'bg-pink-100 text-pink-700',
  SPORTS: 'bg-orange-100 text-orange-700',
};

export const EventCard: React.FC<EventCardProps> = ({ event, user, onEdit, onDelete, onClick }) => {
  const isAdmin = user.role === 'ADMIN';

  return (
    <div 
      onClick={() => onClick(event)}
      className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md hover:border-indigo-200 transition-all duration-300 flex flex-col h-full cursor-pointer"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm ${typeColors[event.type] || 'bg-gray-100 text-gray-700'}`}>
            {event.type}
          </span>
        </div>
        {isAdmin && (
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => { e.stopPropagation(); onEdit(event); }}
              className="p-2 bg-white/90 backdrop-blur-sm text-indigo-600 rounded-full hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
              title="Edit Event"
            >
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(event.id); }}
              className="p-2 bg-white/90 backdrop-blur-sm text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-colors shadow-sm"
              title="Delete Event"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
              {event.title}
            </h3>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
          {event.description}
        </p>

        <div className="space-y-2.5 text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-indigo-500" />
            <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-500" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-indigo-500" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
              <Users className="h-3.5 w-3.5" />
              <span>{event.attendeeCount} Attending</span>
            </div>
            <span className="text-xs font-medium text-indigo-600 group-hover:text-indigo-800 transition-colors">
                View Details →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
