import React from 'react';
import { CampusEvent, User } from '../types';
import { X, Calendar, Clock, MapPin, Users, UserCheck, CheckCircle2, Circle } from 'lucide-react';

interface EventDetailsModalProps {
  event: CampusEvent | null;
  isOpen: boolean;
  onClose: () => void;
  currentUser: User;
  onJoin: (eventId: string) => void;
  onToggleAttendance: (eventId: string, userId: string) => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ 
  event, 
  isOpen, 
  onClose, 
  currentUser,
  onJoin,
  onToggleAttendance
}) => {
  if (!isOpen || !event) return null;

  const isRegistered = event.registrations?.some(r => r.userId === currentUser.id);
  const isAdmin = currentUser.role === 'ADMIN';

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity backdrop-blur-sm" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="relative inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl w-full">
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="relative h-64 sm:h-80">
            <img 
              src={event.imageUrl} 
              alt={event.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 sm:p-8">
              <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold uppercase tracking-wide rounded-full">
                {event.type}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white shadow-sm">
                {event.title}
              </h2>
            </div>
          </div>

          <div className="px-6 py-6 sm:px-8 sm:py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Left Column: Details */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">About Event</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {event.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Date</p>
                      <p className="text-sm font-semibold">{new Date(event.date).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Time</p>
                      <p className="text-sm font-semibold">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Location</p>
                      <p className="text-sm font-semibold">{event.location}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                     <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Organizer</p>
                      <p className="text-sm font-semibold">{event.organizer}</p>
                    </div>
                  </div>
                </div>

                {/* Admin Attendance Section */}
                {isAdmin && (
                  <div className="pt-6 border-t border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <UserCheck className="h-5 w-5 text-indigo-600" />
                      Attendance Management
                    </h3>
                    
                    <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                      {event.registrations && event.registrations.length > 0 ? (
                        <div className="divide-y divide-gray-200">
                          {event.registrations.map((reg) => (
                            <div key={reg.userId} className="flex items-center justify-between p-4 hover:bg-gray-100 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className={`h-2 w-2 rounded-full ${reg.attended ? 'bg-green-500' : 'bg-gray-300'}`} />
                                <span className="font-medium text-gray-700">{reg.userName}</span>
                              </div>
                              <button
                                onClick={() => onToggleAttendance(event.id, reg.userId)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                                  reg.attended 
                                    ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                                    : 'bg-white border border-gray-300 text-gray-600 hover:bg-gray-50'
                                }`}
                              >
                                {reg.attended ? (
                                  <>
                                    <CheckCircle2 className="h-4 w-4" />
                                    Present
                                  </>
                                ) : (
                                  <>
                                    <Circle className="h-4 w-4" />
                                    Mark Present
                                  </>
                                )}
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center text-gray-500">
                          No students have registered yet.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Action */}
              <div className="border-l border-gray-100 pl-0 md:pl-8 flex flex-col">
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6">
                  <div className="text-center mb-6">
                    <p className="text-sm text-gray-500 mb-1">Total Attendees</p>
                    <p className="text-3xl font-bold text-indigo-600">{event.attendeeCount}</p>
                  </div>
                  
                  {!isAdmin ? (
                    <button
                      onClick={() => onJoin(event.id)}
                      disabled={isRegistered}
                      className={`w-full py-3 px-4 rounded-lg font-semibold shadow-sm transition-all transform hover:-translate-y-0.5 ${
                        isRegistered 
                          ? 'bg-green-100 text-green-700 cursor-default hover:translate-y-0 border border-green-200' 
                          : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md'
                      }`}
                    >
                      {isRegistered ? (
                        <span className="flex items-center justify-center gap-2">
                          <CheckCircle2 className="h-5 w-5" />
                          Registered
                        </span>
                      ) : (
                        'Join Event'
                      )}
                    </button>
                  ) : (
                    <div className="text-center text-sm text-gray-500 bg-white p-3 rounded-lg border border-gray-200">
                      Admin Mode: Manage event details and attendance below.
                    </div>
                  )}
                </div>

                <div className="mt-auto space-y-3">
                   <h4 className="font-medium text-gray-900 text-sm">Registered Students</h4>
                   <div className="flex -space-x-2 overflow-hidden">
                      {event.registrations?.slice(0, 5).map((reg, i) => (
                         <div key={i} className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">
                            {reg.userName.charAt(0)}
                         </div>
                      ))}
                      {(event.registrations?.length || 0) > 5 && (
                          <div className="inline-block h-8 w-8 rounded-full ring-2 ring-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                              +{event.registrations!.length - 5}
                          </div>
                      )}
                      {(event.registrations?.length || 0) === 0 && (
                          <span className="text-xs text-gray-400 italic">Be the first to join!</span>
                      )}
                   </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};