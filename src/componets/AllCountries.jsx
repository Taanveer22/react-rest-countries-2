import { useState, useEffect } from "react";
import Country from "./Country";
import "./AllCountriesStyle.css";


const AllCountries = () => {
  const [countries, setCountries] = useState([]);
  const [traveledCountries, setTraveledCountries] = useState([]);
  const [exploredFlags, setExploredFlags] = useState([]);
  useEffect(() => {
    fetch("/restCountries.json")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);
  const handleTraveled = (markCountryData) => {
    // console.log("add this country to travel list");
    // console.log(markCountryData);
    const newTraveledCountries = [...traveledCountries, markCountryData];
    setTraveledCountries(newTraveledCountries);
  };

  const handleExploredFlags = (markFlagData) => {
    console.log("add this flag to explore list");
    console.log(markFlagData);
    const newExploredFlags = [...exploredFlags, markFlagData];
    setExploredFlags(newExploredFlags);
  };
  return (
    <div>
      <h1> Total available countries : {countries.length}</h1>
      {/* traveled countries list */}
      <div className="traveled-countries-container">
        <h1>All traveled countries : {traveledCountries.length}</h1>
        {traveledCountries.map((markCountryData) => (
          <li>{markCountryData.name}</li>
        ))}
      </div>
      {/* explored flag list */}
      <div className="flag-container">
        <h1>All explored flag : {exploredFlags.length} </h1>
        {exploredFlags.map((markFlagData) => (
          <img src={markFlagData.flag}></img>
        ))}
      </div>
      {/* display all countries */}
      <div className="container">
        {countries.map((element) => (
          <Country
            data={element}
            handleTraveled={handleTraveled}
            handleExploredFlags={handleExploredFlags}
          ></Country>
        ))}
      </div>
     
    </div>
  );
};

export default AllCountries;
