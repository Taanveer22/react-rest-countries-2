import "./CountryStyle.css";
import { useState } from "react";
const Country = ({ data, handleTraveled, handleExploredFlags }) => {
  // console.log(data);
  // console.log(handleTraveled);
  console.log(handleExploredFlags);
  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    // setVisited(true);
    setVisited(!visited);
  };

  return (
    <div className={`card ${visited ? "visited-card" : "not-visited-card"}`}>
      <img src={data.flag} style={{ width: "300px", height: "150px" }} />
      <h3
        style={{
          color: visited ? "white" : "yellow",
        }}
      >
        Name : {data.name}
      </h3>
      <p>Capital : {data.capital}</p>
      <p>Language : {data.language.name}</p>
      <p>Currency : {data.currency.name}</p>
      <p>Dialing Code : {data.dialling_code}</p>
      <button onClick={handleVisited}>
        {visited ? "visited" : "not visited"}
      </button>{" "}
      <br /> <br />
      {/* {visited && "i have visited this country"} */}
      {visited ? "I have visited here" : " I have not visited here"}
      <br /> <br />
      <button onClick={() => handleTraveled(data)}>mark as traveled</button>
      <br /> <br />
      <button onClick={()=> handleExploredFlags(data)}>mark as explored flag</button>
    </div>
  );
};

export default Country;
