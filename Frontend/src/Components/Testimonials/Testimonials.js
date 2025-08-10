import React, { useRef } from "react";
import "./Testimonials.css";
import profile1 from "../../asserts/images/imgi_10_about-Bupj5-5F.png";
import profile2 from "../../asserts/images/imgi_13_gallery-2-DYatBGZh.png";
import profile3 from "../../asserts/images/imgi_15_gallery-4-LJEJ329C.png";
import profile4 from "../../asserts/images/imgi_20_user-2-UK2CIdqi.png";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
const testimonials = [
  {
    name: "Emily Williams",
    location: "Edusity, USA",
    image: profile1,
    message:
      "Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
  },
  {
    name: "William Jackson",
    location: "Edusity, USA",
    image: profile2,
    message:
      "Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
  },
  {
    name: "Emily Williams",
    location: "Edusity, USA",
    image: profile3,
    message:
      "Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
  },
  {
    name: "William Jackson",
    location: "Edusity, USA",
    image: profile4,
    message:
      "Choosing to pursue my degree at Edusity was one of the best decisions I’ve ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations.",
  },
  // Add more testimonials if needed
];

const Testimonials = () => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    const container = sliderRef.current;
    const cardWidth = container.offsetWidth / 2; // Scroll 1 card at a time
    container.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="testimonial-section" id="testimonials">
      <p className="testimonial-subtitle">TESTIMONIALS</p>
      <h2 className="testimonial-title">What Student Says</h2>

      <div className="testimonial-slider-wrapper">
        <button className="nav-button left" onClick={() => scroll("left")}>
          <span className="arrow">
            <FaArrowLeft />
          </span>
        </button>

        <div className="testimonial-slider" ref={sliderRef}>
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-header">
                <img
                  src={item.image}
                  alt={item.name}
                  className="testimonial-img"
                />
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.location}</p>
                </div>
              </div>
              <p className="testimonial-msg">{item.message}</p>
            </div>
          ))}
        </div>

        <button className="nav-button right" onClick={() => scroll("right")}>
          <span className="arrow">
            <FaArrowRight />
          </span>
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
