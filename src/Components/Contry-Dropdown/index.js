import React, { useState } from "react";


const countries = [
    { name: 'United States', code: 'US' },
    { name: 'Canada', code: 'CA' },
    { name: 'Mexico', code: 'MX' },
    // ... more countries
];
const CountryDropdown = () => {

    const [selectedCountry, setSelectedCountry] = useState('');

    const handleCountryChange = (event) => {
        setSelectedCountry(event.target.value);
    };

    return (
        <div className="country-dropdown  d-flex flex-column bg-danger">
           
        </div>

    )

    //  <span className="col-12 mb-2">
    //             Select Country
    //         </span>
    //         <select  className="col-6"value={selectedCountry} onChange={handleCountryChange}>

    //             {countries.map((country) => (
    //                 <option key={country.code} value={country.code}>
    //                     {country.name}
    //                 </option>
    //             ))}
    //         </select>

}

export default CountryDropdown;