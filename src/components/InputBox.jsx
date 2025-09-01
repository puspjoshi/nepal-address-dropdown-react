import React, { useState } from "react";

function InputBox({onChange}) {
  return (
    <div className="mb-4">
        <label className="text-2xl block">Address</label>
        <input 
            type= "text" 
            id= "address"
            onChange= {onChange} 
            name= "address" 
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200" 
        />
    </div>
  )
}

export default InputBox