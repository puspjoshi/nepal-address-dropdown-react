import React, { useEffect, useState } from "react";
import SelectInput from './SelectInput';
import InputBox from './InputBox';
import Button from "./Button";
import {motion} from "framer-motion";
import { useNavigate } from "react-router-dom";
import BASE_URL from "../api";


function AddressForm() {
  const navigate = useNavigate();
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [zones, setZones] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("");
  
  

  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedCities, setSeletedCities] = useState("");
  const [selectedZones, setSeletedZones] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
  const fetchProvinces = async () => {
    try {
      let res = await fetch(`${BASE_URL}address.php?type=provinces`);
      let data = await res.json();
      setProvinces(data);
    } catch (e) {
      console.error("Failed to load provinces", e);
    }
  };
    fetchProvinces();
  }, []);

  useEffect(() => {
    if(!selectedProvince) return;
    const fetchCities = async () => {
      try{
        let res = await fetch(`${BASE_URL}address.php?province_id=${selectedProvince}&type=cities`);
        let data = await res.json();
        setCities(data);
      }catch(e){
        console.error("Failed to load cities", e);
      }

    };
    fetchCities();
  },[selectedProvince]);

  useEffect(() => {
    if(!selectedCities) return;
    const fetchZones = async () => {
      try{
        let res = await fetch(`${BASE_URL}address.php?city_id=${selectedCities}&type=zones`);
        let data = await res.json();
        setZones(data);
      }catch(e){
        console.error("Failed to load zones", e);
      }
    };
    fetchZones();
  },[selectedCities]);

  const handleSave = () => {
    const data = {
      province: selectedProvince,
      city: selectedCities,
      zone: selectedZones,
      address: address,
    };

    fetch(`${BASE_URL}save-address.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    .then(res => res.json())
    .then(response => {
      console.log("Saved:", response);
      if(response.status == "success"){
        
        setPopupMessage(" Address saved successfully!");
        setPopupType("success");
        setShowPopup(true);

        setTimeout(() => {
          setShowPopup(false);
          navigate("/thank-you");
        }, 3000);
      }else{
        setPopupMessage("Failed to save address. Please try again.");
        setPopupType("error");
        setShowPopup(true);
        setTimeout(() => {
          setShowPopup(false);
        }, 3000);
      }
      
    })
    .catch(err => console.error("Error:", err));

  }

  return (
    <>
        
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-white rounded-2xl shadow-xl p-8 w-1/3"
        >
            <h2 className="text-2xl text-gray-800 font-bold mb-4">Select Address</h2>
            
            
            <SelectInput
                    label="province"
                    id="province"
                    name = "province" 
                    value = {selectedProvince} 
                    onChange = {(e) => setSelectedProvince(e.target.value)} 
                    options = {provinces}
                    placeholder = "Please choose your provinces" 
                ></SelectInput>
            
             <SelectInput
                    label="city"
                    id="city"
                    name = "city" 
                    value = {selectedCities} 
                    onChange = {(e) => setSeletedCities(e.target.value)} 
                    options = {cities}
                    placeholder = "Please choose your City" 
                ></SelectInput>


            <SelectInput
                    label="zone"
                    id="zone"
                    name= "zone" 
                    value= {selectedZones} 
                    onChange= {(e) => setSeletedZones(e.target.value)} 
                    options= {zones}
                    placeholder = "Please choose your Zones" 
                ></SelectInput>

            <InputBox onChange={(e) => setAddress(e.target.value)} />

            <Button onClick={handleSave} />
            </motion.div>

            {/* 🔹 Sticky Popup */}
            {showPopup && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className={`
                  fixed 
                  bottom-5 
                  right-5  
                  text-white 
                  px-6 
                  py-3 
                  rounded-lg 
                  shadow-lg
                  ${popupType === 'success' ? 'bg-green-600' : 'bg-red-600'}
                  `}
              >
                {popupMessage} 
              </motion.div>
            )}
             
    </>
  )
}

export default AddressForm
