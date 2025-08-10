import React from "react";
import "./aboutUniversity.css";
import videoThumbnail from "../../asserts/images/imgi_10_about-Bupj5-5F.png"; 
import videoSrc from "../../asserts/videos/college-video-6XtGR-D3.mp4";

const AboutUniversity = () => {
  return (
    <div className="about-university-container" id="about">
      <div className="video-section">
        <video controls poster={videoThumbnail} className="video-player">
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="text-section">
        <h4 className="sub-heading">ABOUT UNIVERSITY</h4>
        <h1 className="main-heading">Nurturing Tomorrow's Leaders Today</h1>
        <p>
          Embark on a transformative educational journey with our university’s
          comprehensive education programs. Our cutting-edge curriculum is
          designed to empower students with the knowledge, skills, and
          experiences needed to excel in the dynamic field of education.
        </p>
        <p>
          With a focus on innovation, hands-on learning, and personalized
          mentorship, our programs prepare aspiring educators to make a
          meaningful impact in classrooms, schools, and communities.
        </p>
        <p>
          Whether you aspire to become a teacher, administrator, counselor, or
          educational leader, our diverse range of programs offers the perfect
          pathway to achieve your goals and unlock your full potential in
          shaping the future of education.
        </p>
      </div>
    </div>
  );
};

export default AboutUniversity;
