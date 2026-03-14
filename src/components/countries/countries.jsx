import React, { use } from 'react';
import Country from '../country/country';
import './countries.css';

const Countries = ({countriesPromies}) => {
  const countriesData=use(countriesPromies);
  const countries=countriesData.countries;
  
    return (
        <div >
            
            <div className='countries'>

            {
                countries.map(country=><Country key={country.cca3.cca3} country={country}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;