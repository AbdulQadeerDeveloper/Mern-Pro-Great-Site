import React from "react";
import "./offer.css";
import Image1 from "../../asserts/images/imgi_15_gallery-4-LJEJ329C.png";
import Image2 from "../../asserts/images/imgi_6_program-2-DRqwF0EM.png";
import Image3 from "../../asserts/images/imgi_8_program-3-C0g4YULi.png";
import Image1Icon from "../../asserts/images/imgi_5_default.png";
import Image2Icon from "../../asserts/images/imgi_7_default.png";
import Image3Icon from "../../asserts/images/imgi_9_default.png";
const Offer = () => {
  return (
    <div className="offer-section" id="program">
      <div class="title">
        <p>Our PROGRAM</p>
        <h2>What We Offer</h2>
      </div>

      <div className="wrapper-offer">
        <div className="card-container-offer">
          <img className="imageOffer" src={Image1} alt="Travel" />
          <div className="info-offer" id="offer-info">
            <img className="imageOffer" src={Image1Icon} alt="Travel" />
            <p>Graduation Degree</p>
          </div>
        </div>

        <div className="card-container-offer">
          <img src={Image2} alt="Pragser Wildsee" />
          <div className="info-offer" id="offer-info1">
            <img className="imageOffer" src={Image2Icon} alt="Travel" />
            <p>Masters Degree</p>
          </div>
        </div>

        <div className="card-container-offer">
          <img src={Image3} alt="Heaven on Earth" />
          <div className="info-offer" id="offer-info1">
            <img className="imageOffer" src={Image3Icon} alt="Travel" />
            <p>Post Graduation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offer;
