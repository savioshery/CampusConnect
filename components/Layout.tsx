import React from 'react';
import { User } from '../types';
import { LogOut, GraduationCap, Calendar, User as UserIcon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">
                Campus<span className="text-indigo-600">Connect</span>
              </span>
            </div>

            {user && (
              <div className="flex items-center gap-4">
                <div className="hidden md:flex items-center gap-2 text-sm text-gray-600 bg-gray-100 py-1.5 px-3 rounded-full">
                  <UserIcon className="h-4 w-4" />
                  <span className="font-medium">{user.name}</span>
                  <span className="text-gray-400">|</span>
                  <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">
                    {user.role}
                  </span>
                </div>
                
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-gray-500">
            <Calendar className="h-5 w-5" />
            <span className="text-sm">© 2024 CampusConnect. All rights reserved.</span>
          </div>
          <div className="text-sm text-gray-400">
            Designed for University Event Management
          </div>
        </div>
      </footer>
    </div>
  );
};
