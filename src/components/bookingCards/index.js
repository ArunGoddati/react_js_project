import React from 'react';
import { FaStar, FaStethoscope, FaLanguage, FaUserMd } from 'react-icons/fa';
import "./index.css"
const bookingCards = () => {
    return (
        <div className='bookingCardSection'>
            <div className="doctor-card">
                <img
                    src="https://iili.io/F4B7Ie9.png"
                    alt="Dr. Prerna Narang"
                    className="doctor-image"
                />
                <div className="rating-badge">
                    4.5 <FaStar className="star-icon" />
                </div>
                <h2>Dr. Prerna Narang</h2>
                <p><FaStethoscope className="icon" /> Male-Female Infertility</p>
                <p><FaUserMd className="icon" /> 7 years of Experience</p>
                <p><FaLanguage className="icon" /> Speaks: English, Hindi, Marathi</p>
                <div className="consultation-options">
                    <button className="option-btn">Video Consultation <spna className="spanElement">₹800</spna></button>
                    <button className="option-btn">Chat Consultation <span className="spanElement">Free</span></button>
                </div>
                <button className="view-profile">View Profile</button>
                <button className="book-now">Book a consultation</button>
            </div>
            <div className="doctor-card">
                <img
                    src="https://iili.io/F4B7Ie9.png"
                    alt="Dr. Prerna Narang"
                    className="doctor-image"
                />
                <div className="rating-badge">
                    4.5 <FaStar className="star-icon" />
                </div>
                <h2>Dr. Prerna Narang</h2>
                <p><FaStethoscope className="icon" /> Male-Female Infertility</p>
                <p><FaUserMd className="icon" /> 7 years of Experience</p>
                <p><FaLanguage className="icon" /> Speaks: English, Hindi, Marathi</p>
                <div className="consultation-options">
                    <button className="option-btn">Video Consultation <spna className="spanElement">₹800</spna></button>
                    <button className="option-btn">Chat Consultation <span className="spanElement">Free</span></button>
                </div>
                <button className="view-profile">View Profile</button>
                <button className="book-now">Book a consultation</button>
            </div>
            <div className="doctor-card">
                <img
                    src="https://iili.io/F4B7Ie9.png"
                    alt="Dr. Prerna Narang"
                    className="doctor-image"
                />
                <div className="rating-badge">
                    4.5 <FaStar className="star-icon" />
                </div>
                <h2>Dr. Prerna Narang</h2>
                <p><FaStethoscope className="icon" /> Male-Female Infertility</p>
                <p><FaUserMd className="icon" /> 7 years of Experience</p>
                <p><FaLanguage className="icon" /> Speaks: English, Hindi, Marathi</p>
                <div className="consultation-options">
                    <button className="option-btn">Video Consultation <spna className="spanElement">₹800</spna></button>
                    <button className="option-btn">Chat Consultation <span className="spanElement">Free</span></button>
                </div>
                <button className="view-profile">View Profile</button>
                <button className="book-now">Book a consultation</button>
            </div>
        </div>
  );
}

export default bookingCards;