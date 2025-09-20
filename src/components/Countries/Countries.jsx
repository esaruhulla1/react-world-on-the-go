
import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css"
const Countries = ({ CountriesPromise }) => {
    const [visitedCountries, setvisitedCountries] = useState([])
    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country];
        setvisitedCountries(newVisitedCountries)
        
    }
    const countriesData = use(CountriesPromise)
    const countries = countriesData.countries

    return (
        <div >
            <h1>In the Countries {countries.length}</h1>
            <h3>Toatal Countries Visited: {visitedCountries.length}</h3>
            <ol>
                {
                    visitedCountries.map(country=> <li key={country.cca3.cca3}>{country.name.common}</li>)
                }
            </ol>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3}
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}
                        ></Country>)
                }
            </div>

        </div>
    );
};

export default Countries;
