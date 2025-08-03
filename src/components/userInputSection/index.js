import React from 'react';
import { FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import "./index.css";
const userInputSection = () => {
    return (
        <div className="userInputSection">
            <h1 className="userMainHeading">Find expert Doctors for an In-clinic session here </h1>
            <div className="location-search-container">
                <div className="dropdown-wrapper">
                    <FaMapMarkerAlt className="icon" />
                    <select className="location-dropdown">
                        <option>Hyderabad</option>
                        <option>Bangalore</option>
                        <option>Delhi</option>
                    </select>
                </div>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="eg. Doctor, specialisation, clinic name"
                    />
                    <FaArrowRight className="arrow-icon" />
                </div>
            </div>
        </div>
    )
}

export default userInputSection;