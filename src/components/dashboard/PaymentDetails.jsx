import React, { useState } from 'react';
import { Wallet, Tag } from 'lucide-react';

export default function PaymentDetails() {
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
      
      {/* Wallet Balance Section */}
      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg mb-6">
        <div className="flex items-start">
          <div className="mt-1 mr-3 text-[#2563eb]">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900">Wallet Balance</h3>
            <p className="text-xs text-gray-500 mt-0.5">₹500.00 available</p>
          </div>
        </div>
        <button className="px-4 py-1.5 border border-gray-200 rounded-md text-sm font-semibold text-[#2563eb] hover:bg-gray-50 transition-colors">
          Apply
        </button>
      </div>

      {/* Apply Coupon Section */}
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <Tag className="w-4 h-4 text-gray-400 mr-2" />
          <h3 className="text-sm font-bold text-gray-900">Apply Coupon</h3>
        </div>

        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Enter coupon code"
            className="w-full px-4 py-2.5 pr-20 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500"
          />
          <button className="absolute inset-y-0 right-2 flex items-center px-2 text-sm font-bold text-[#2563eb] hover:text-blue-700">
            Apply
          </button>
        </div>

        <div className="space-y-3">
          {/* Coupon 1 */}
          <label 
            className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedCoupon === 'WELCOME20' ? 'border-[#2563eb] bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div>
              <span className="text-sm font-bold text-gray-900 mr-2">WELCOME20</span>
              <span className="text-xs text-gray-500">20% off on your first month</span>
            </div>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              selectedCoupon === 'WELCOME20' ? 'border-[#2563eb]' : 'border-gray-300'
            }`}>
              {selectedCoupon === 'WELCOME20' && <div className="w-2 h-2 rounded-full bg-[#2563eb]" />}
            </div>
            <input 
              type="radio" 
              name="coupon" 
              className="hidden" 
              checked={selectedCoupon === 'WELCOME20'}
              onChange={() => setSelectedCoupon('WELCOME20')}
            />
          </label>

          {/* Coupon 2 */}
          <label 
            className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
              selectedCoupon === 'ANNUAL50' ? 'border-[#2563eb] bg-blue-50/30' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div>
              <span className="text-sm font-bold text-gray-900 mr-2">ANNUAL50</span>
              <span className="text-xs text-gray-500">50% off on annual plans</span>
            </div>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              selectedCoupon === 'ANNUAL50' ? 'border-[#2563eb]' : 'border-gray-300'
            }`}>
              {selectedCoupon === 'ANNUAL50' && <div className="w-2 h-2 rounded-full bg-[#2563eb]" />}
            </div>
            <input 
              type="radio" 
              name="coupon" 
              className="hidden" 
              checked={selectedCoupon === 'ANNUAL50'}
              onChange={() => setSelectedCoupon('ANNUAL50')}
            />
          </label>
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Totals Section */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500 font-medium">Subtotal</span>
          <span className="font-bold text-gray-900">₹14,999.00</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-500 font-medium">Tax (18% GST)</span>
          <span className="font-bold text-gray-900">₹1,079.64</span>
        </div>
        <div className="flex justify-between items-center pt-2">
          <span className="text-base font-bold text-gray-900">Total due today</span>
          <span className="text-2xl font-bold text-[#2563eb] tracking-tight">16,078.64</span>
        </div>
      </div>

      {/* Proceed Button */}
      <button className="w-full py-3.5 bg-[#2563eb] hover:bg-blue-700 text-white rounded-md text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500">
        Proceed to Payment
      </button>

    </div>
  );
}
