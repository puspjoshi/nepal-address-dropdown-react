import React, {useEffect, useState} from "react";
import {motion} from "framer-motion";
import BASE_URL from "../api";

function ThankYou() {
  const [addresses, setAddresses] = useState([]);
  useEffect(() => {
    const fetchAddresses = async () => {
      try{
        let res = await fetch(`${BASE_URL}address.php?type=allAddress`);
        let data = await res.json();
        setAddresses(data);
      }catch(e){
        console.log('Failed to load addresses ', e);
      }
    }
    fetchAddresses();
  },[]);
  

  return (
    <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white rounded-2xl shadow-xl p-8 w-1/3"
      >
      <h1 className="text-3xl font-bold">Address List</h1>
      {
        addresses.map((address) => (
          <div key={address.id} className="border border-b-blue-200 p-5">
            <p>{address.address}</p>
            <p></p>
            <p>{address.prvince_name} - {address.city_name} - {address.zone_name}</p>
          </div>
        ))
      }
      
    </motion.div>
  );
}

export default ThankYou;