import React from 'react';
import Header from './components/layout/Header';
import BillingForm from './components/dashboard/BillingForm';
import OrderSummary from './components/dashboard/OrderSummary';
import PaymentDetails from './components/dashboard/PaymentDetails';
import { ArrowLeft } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to plans
        </button>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Billing Details */}
          <div className="flex-1 bg-white rounded-xl shadow-sm p-6 lg:p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Review your details</h1>
            <h2 className="text-lg font-semibold text-gray-800 mb-6">Billing Information</h2>
            
            <BillingForm />
          </div>

          {/* Right Column: Order Summary & Payment */}
          <div className="w-full lg:w-[420px] flex flex-col gap-6">
            <OrderSummary />
            <PaymentDetails />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
