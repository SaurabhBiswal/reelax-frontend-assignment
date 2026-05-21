import React from 'react';
import { ArrowUpCircle } from 'lucide-react';

export default function OrderSummary() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
      
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-baseline">
          <span className="text-3xl font-bold text-gray-900 tracking-tight">₹4,999</span>
          <span className="text-sm text-gray-500 font-medium ml-1">/month</span>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-[#2563eb] tracking-wider uppercase mb-0.5">SELECTED PLAN</p>
          <p className="text-base font-bold text-gray-900">Startup</p>
        </div>
      </div>
      
      <p className="text-sm text-gray-500 mb-6">Includes 5,000 credits/mo.</p>
      
      <button className="w-full flex justify-center items-center py-2.5 px-4 border border-blue-200 rounded-full text-sm font-semibold text-[#2563eb] hover:bg-blue-50 transition-colors">
        <ArrowUpCircle className="w-4 h-4 mr-2" />
        Upgrade to Growth Plan
      </button>
    </div>
  );
}
