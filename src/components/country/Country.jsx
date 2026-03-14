import React, { useState } from 'react';
import './Country.css'
const Country = ({country}) => {
    const [visit,setVisit]=useState(false);
    const handleVisit=()=>{
        setVisit(!visit);
    }
    console.log(country);
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}/>
           <h1>Country Name:{country.name.common}</h1>
           <h3>Population:{country.population.population}</h3>
           <h3>Area:{country.area.area}</h3>
           {
            country.area.area>300000?"big country":"small country"
           }
           <button className='btn' onClick={handleVisit}>{visit?"visited":"Not visited"}</button>
           {
            visit&&<p>You visited the country</p>
           }
        </div>
    );
};

export default Country;