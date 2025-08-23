import CountryDetails from "./CountryDetails";

const CountryDescription = (props) => {
  // console.log(props);
  return (
    <div>
      <h6>inside country description component</h6>
      <CountryDetails {...props}></CountryDetails>
    </div>
  );
};

export default CountryDescription;
