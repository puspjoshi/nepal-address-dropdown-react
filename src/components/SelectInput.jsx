import React, { useState } from "react";

export default function Dropdown({ label, id, name, value, onChange, options }) {
  
  return (
    <div className="mb-4">
        <label htmlFor={id} className="text-2xl block text-gray-800 font-medium capitalize">{label}</label>
        <select 
            id={id} 
            name={name} 
            value={value}
            onChange= {onChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
        >
            <option value="" disabled >Please choose your {label}</option>
            {
                options.map((option) => (
                  <option key={option.id} value={option.id}> {option.name} </option>
                ))
            }
            
        </select> 
    </div>
  );
}