import React, { useState } from 'react';
import { User, Role } from '../types';
import { authenticateUser, registerUser } from '../services/mockData';
import { GraduationCap, Lock, User as UserIcon, AlertCircle, UserPlus, ArrowRight } from 'lucide-react';

interface LoginFormProps {
  onLogin: (user: User) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Form States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('STUDENT');
  
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (isRegistering) {
        if (!name || !username || !password) {
          setError('All fields are required');
          return;
        }
        const newUser = registerUser({ username, name, role }, password);
        onLogin(newUser);
      } else {
        const user = authenticateUser(username, password);
        if (user) {
          onLogin(user);
        } else {
          setError('Invalid username or password');
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    }
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
    setUsername('');
    setPassword('');
    setName('');
    setRole('STUDENT');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center">
      <div className="absolute inset-0 bg-indigo-900/70 backdrop-blur-sm"></div>
      
      <div className="max-w-md w-full space-y-8 relative z-10 bg-white p-10 rounded-2xl shadow-2xl transition-all duration-300">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-indigo-600 rounded-xl flex items-center justify-center rotate-3 hover:rotate-0 transition-transform duration-300 shadow-lg">
            <GraduationCap className="h-10 w-10 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            {isRegistering ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {isRegistering ? 'Join' : 'Sign in to'} <span className="text-indigo-600 font-bold">CampusConnect</span>
          </p>
        </div>
        
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-md bg-red-50 p-4 flex items-center gap-3 border border-red-200 animate-pulse">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}
          
          <div className="space-y-4">
            {isRegistering && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required={isRegistering}
                    className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border bg-white text-gray-900"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                Username / ID
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border bg-white text-gray-900"
                  placeholder="Enter your ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border bg-white text-gray-900"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {isRegistering && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  I am a...
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole('STUDENT')}
                    className={`flex items-center justify-center px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                      role === 'STUDENT'
                        ? 'bg-indigo-600 border-transparent text-white shadow-md'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('ADMIN')}
                    className={`flex items-center justify-center px-4 py-2 border rounded-lg text-sm font-medium transition-all ${
                      role === 'ADMIN'
                        ? 'bg-indigo-600 border-transparent text-white shadow-md'
                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    Staff / Admin
                  </button>
                </div>
              </div>
            )}
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-lg hover:shadow-xl transition-all"
            >
              <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                {isRegistering ? (
                   <UserPlus className="h-5 w-5 text-indigo-500 group-hover:text-indigo-400" />
                ) : (
                   <ArrowRight className="h-5 w-5 text-indigo-500 group-hover:text-indigo-400" />
                )}
              </span>
              {isRegistering ? 'Create Account' : 'Sign in'}
            </button>
          </div>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
           <div className="text-center">
            <p className="text-sm text-gray-600 mb-3">
              {isRegistering ? 'Already have an account?' : 'New to CampusConnect?'}
            </p>
            <button
              onClick={toggleMode}
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              {isRegistering ? 'Sign in instead' : 'Create an account'}
            </button>
           </div>
        </div>
        
        {!isRegistering && (
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-xs text-center text-gray-500 uppercase tracking-wide font-semibold mb-3">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div 
                className="bg-indigo-50 p-3 rounded-lg border border-indigo-100 cursor-pointer hover:bg-indigo-100 transition-colors text-center"
                onClick={() => { setUsername('admin'); setPassword('password'); }}
              >
                <p className="text-xs text-indigo-500 font-bold mb-1">Admin</p>
                <p className="text-xs text-gray-600 font-mono">admin / password</p>
              </div>
              <div 
                className="bg-emerald-50 p-3 rounded-lg border border-emerald-100 cursor-pointer hover:bg-emerald-100 transition-colors text-center"
                onClick={() => { setUsername('student'); setPassword('password'); }}
              >
                <p className="text-xs text-emerald-600 font-bold mb-1">Student</p>
                <p className="text-xs text-gray-600 font-mono">student / password</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
