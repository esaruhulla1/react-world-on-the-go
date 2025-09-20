import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries }) => {
    let [Visited, setvisited] = useState(false)
    // console.log(handleVisitedCountries);
    
    const handleVisited = () => {
        // if(Visited){
        //     setvisited(false)
        // }else{
        //     setvisited(true)
        // }

        // setvisited(Visited? false: true)
        setvisited(!Visited)
        handleVisitedCountries(country)
    }

    return (
        // <div className={`country ${Visited && 'country-visited'}`}>
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Population: {country?.population?.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "Big Country" : "Small Country"}</p>
            <button onClick={handleVisited}> {Visited?"Visited":"Not Visited"}</button>
        </div>
    );
};

export default Country;