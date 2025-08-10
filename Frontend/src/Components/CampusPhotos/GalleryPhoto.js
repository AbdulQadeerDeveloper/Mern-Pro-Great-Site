import React from "react";
import "./GalleryPhoto.css";
import Image1 from "../../asserts/images/imgi_12_gallery-1-HP2uKW94.png";
import Image2 from "../../asserts/images/imgi_13_gallery-2-DYatBGZh.png";
import Image3 from "../../asserts/images/imgi_14_gallery-3-C4KpO1U2.png";
import Image4 from "../../asserts/images/imgi_15_gallery-4-LJEJ329C.png";
import { FaArrowRightLong } from "react-icons/fa6";

const GalleryPhoto = () => {
  return (
    <div className="gallery-section" id="campus">
      <div className="gallery-title">
        <p>Gallery</p>
        <h2>Campus Photos</h2>
      </div>

      <div className="gallery-wrapper">
        {[Image1, Image2, Image3, Image4].map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image} alt={`Campus view ${index + 1}`} />
          </div>
        ))}
      </div>
      <div className="gallery-button">
      <a href="#" className="btn flex items-center gap-2" id="exploreMore">
        Explore more <FaArrowRightLong />
      </a>
      </div>
    </div>
  );
};

export default GalleryPhoto;
