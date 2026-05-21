import React from 'react';

const InputField = ({ label, type = 'text', placeholder, optional = false, value, disabled = false }) => (
  <div className="flex flex-col">
    <label className="mb-1.5 text-sm font-medium text-gray-700 flex items-center">
      {label}
      {optional && <span className="ml-1 text-gray-400 font-normal">(Optional)</span>}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      defaultValue={value}
      disabled={disabled}
      className={`px-3 py-2.5 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-colors
        ${disabled ? 'bg-gray-50 text-gray-400' : 'bg-white text-gray-900'}
        ${disabled ? 'cursor-not-allowed' : ''}
      `}
    />
  </div>
);

const SelectField = ({ label, placeholder }) => (
  <div className="flex flex-col">
    <label className="mb-1.5 text-sm font-medium text-gray-700">{label}</label>
    <div className="relative">
      <select className="appearance-none w-full px-3 py-2.5 border border-gray-200 rounded-md text-sm text-gray-500 bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 transition-colors">
        <option value="">{placeholder}</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  </div>
);

export default function BillingForm() {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputField 
          label="Company Name" 
          placeholder="abhigyan" 
          value="abhigyan" 
          disabled 
        />
        <InputField 
          label="Email" 
          placeholder="abhigyan.pandey@getreelax.com" 
          value="abhigyan.pandey@getreelax.com" 
          disabled 
        />
        
        <InputField 
          label="GST Number" 
          placeholder="GST Number" 
          optional 
        />
        <InputField 
          label="PAN Number" 
          placeholder="PAN Number" 
          optional 
        />

        <InputField 
          label="Premise/House no." 
          placeholder="Premise/House no." 
        />
        <InputField 
          label="Street" 
          placeholder="Street" 
        />

        <SelectField 
          label="State" 
          placeholder="Select state" 
        />
        <SelectField 
          label="City" 
          placeholder="Select city" 
        />

        <InputField 
          label="Country" 
          placeholder="India" 
          value="India" 
          disabled
        />
        <InputField 
          label="Pin Code" 
          placeholder="Pincode" 
        />
      </div>

      <div className="flex justify-end items-center space-x-4 pt-4">
        <button 
          type="button" 
          className="px-6 py-2.5 border border-gray-300 rounded-md text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
        >
          Cancel
        </button>
        <button 
          type="submit" 
          className="px-6 py-2.5 rounded-md text-sm font-semibold text-white bg-[#2563eb] hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
        >
          Save Details
        </button>
      </div>
    </form>
  );
}
