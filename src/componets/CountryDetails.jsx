const CountryDetails = (props) => {
  // console.log(props);
  const { data, handleTraveled, handleExploredFlags } = props;
  console.log(data);
  console.log(handleTraveled);
  console.log(handleExploredFlags);

  return (
    <div>
      <h6>inside country details component</h6>
      <p>currency : {data.currency.name}</p>
      <p>dialing code : {data.dialling_code} </p>
    </div>
  );
};

export default CountryDetails;
