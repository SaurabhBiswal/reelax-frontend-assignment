import React from 'react';
import { Search, Crown, Plus, Menu, User } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Search Input */}
          <div className="flex-1 max-w-lg flex items-center">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Find influencers to collaborate with"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-colors"
              />
            </div>
          </div>

          {/* Right Navigation */}
          <div className="ml-4 flex items-center space-x-4">
            <button className="flex items-center px-4 py-2 bg-amber-100/80 text-amber-600 rounded-md text-sm font-medium hover:bg-amber-100 transition-colors">
              <Crown className="h-4 w-4 mr-2" />
              Upgrade
            </button>
            <button className="flex items-center px-4 py-2 bg-[#2563eb] text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Create Campaign
            </button>

            <div className="flex items-center space-x-3 ml-2 border-l border-gray-200 pl-4">
              <button className="p-1 rounded-full text-gray-400 hover:text-gray-500 bg-gray-100 focus:outline-none">
                <User className="h-6 w-6 text-gray-600 p-0.5" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 focus:outline-none">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
