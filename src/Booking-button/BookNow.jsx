import React from "react";
import { useNavigate } from "react-router-dom";

const BookNowButton = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/booking");  
  };

  return (
    <button
      onClick={handleClick}
      className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-md transition duration-300"
    >
      Book Now
    </button>
  );
};

export default BookNowButton;
