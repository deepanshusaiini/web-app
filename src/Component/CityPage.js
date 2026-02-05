import { useState } from "react";
import { useParams } from "react-router-dom";
function CityPage(){
    const {cityName}=useParams();

    return (
        <div className="city">
            <strong>Selected City:{cityName}</strong>
        </div>
      )
}
  
export default CityPage;

