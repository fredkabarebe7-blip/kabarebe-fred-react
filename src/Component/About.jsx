import React, { useEffect } from "react";
import { FaBullseye, FaLightbulb, FaHandsHelping } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

function About() {
  // Initialize AOS
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // 1000ms animation, only once
  }, []);

  return (
    <section className="about-section">
      <h1 data-aos="fade-up">About Gardent TVET School</h1>
      <p className="about-intro" data-aos="fade-up" data-aos-delay="100">
        Gardent TVET School is committed to providing high-quality technical and vocational education.
        Our goal is to equip students with practical skills and knowledge to excel in their careers
        and contribute meaningfully to the community.
      </p>

      <div className="about-cards">
        <div className="about-card" data-aos="fade-up" data-aos-delay="200">
          <div className="card-icon"><FaBullseye /></div>
          <h2>Our Mission</h2>
          <p>
            To provide high-quality technical and vocational education and training, equipping students
            with the skills, knowledge, and values needed to excel in their professions and serve the community.
          </p>
        </div>

        <div className="about-card" data-aos="fade-up" data-aos-delay="400">
          <div className="card-icon"><FaLightbulb /></div>
          <h2>Our Vision</h2>
          <p>
            To be a center of excellence in vocational education, producing competent, innovative,
            and responsible graduates who meet the demands of industry and society.
          </p>
        </div>

        <div className="about-card" data-aos="fade-up" data-aos-delay="600">
          <div className="card-icon"><FaHandsHelping /></div>
          <h2>Our Values</h2>
          <ul>
            <li>Integrity: Upholding honesty and ethical standards.</li>
            <li>Excellence: Striving for the highest quality in education and training.</li>
            <li>Innovation: Encouraging creativity and problem-solving skills.</li>
            <li>Community: Committing to societal development.</li>
            <li>Respect: Fostering mutual respect and collaboration.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
