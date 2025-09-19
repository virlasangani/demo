'use client'
import { useMemo, useState } from "react";

const cities = [
  { name: "Thane", icon: "🏰" },
  { name: "Noida", icon: "🌞" },
  { name: "Delhi", icon: "🕌" },
  { name: "Hyderabad", icon: "🌉" },
  { name: "Bangalore", icon: "🏙️" },
  { name: "Chennai", icon: "🏖️" },
  { name: "Gurgaon", icon: "🏙️" },
];

const CityDropdown = ({isOpen, menu}) => {

 const popupOpen = useMemo(() => {
    return menu == 'city' && isOpen
 }, [isOpen, menu])

  return (
    <>
      {popupOpen && (
        <div className="absolute left-1/2 -translate-x-1/2  top-[50px] z-10 mt-2 w-64 rounded-lg shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-2">
            {cities.slice(0, 4).map((city) => (
              <button
                key={city.name}
                onClick={() => handleCitySelect(city.name)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <span className="mr-2">{city.icon}</span>{city.name}
              </button>
            ))}
          </div>
          <div className="border-t border-gray-100">
            <div className="py-2 px-4 text-xs text-gray-500">Grand Villa House</div>
            <div className="py-2">
              {cities.slice(4).map((city) => (
                <button
                  key={city.name}
                  onClick={() => handleCitySelect(city.name)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <span className="mr-2">{city.icon}</span>{city.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CityDropdown;
