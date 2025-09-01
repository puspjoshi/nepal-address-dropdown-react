import React from 'react'

function Button({onClick}) {
  return (
    <div>
        <input 
            onClick={onClick}
            type="button" 
            value="Save" 
            className="w-full border 
                        border-gray-300 
                        rounded-lg 
                        px-4 
                        py-2 
                        focus:outline-none 
                        focus:ring 
                        focus:ring-blue-200  
                        hover:text-white 
                        hover:cursor-pointer
                        transition-all 
                        duration-300 
                        ease-in-out 
                        hover:bg-blue-700 
                        hover:scale-105 
                        hover:shadow-lg
                        "  
        />
    </div>
  )
}

export default Button