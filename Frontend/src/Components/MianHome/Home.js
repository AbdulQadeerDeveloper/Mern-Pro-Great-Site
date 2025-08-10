import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
const Home = ({ Title, Discription }) => {
  return (
    <div className="banner" id="home">
      <div className="wrapper">
        <div class="hero-text">
          <h1>{Title}</h1>
          <p>{Discription}</p>
          <a href="#" className="btn flex items-center gap-2">
            Explore more <FaArrowRightLong />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
