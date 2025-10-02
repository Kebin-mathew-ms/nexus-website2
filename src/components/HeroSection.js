import React from 'react';


const HeroSection = () => {
  return (
    <div>
      <section style={{ textAlign: "left", padding: "50px" ,backgroundColor:"#f8f8f8"}}>
        <h1 style={{ lineHeight: "1.4em" }}>
          <span style={{ color: "#003366" }}>Driven by innovation, Focused on </span> <br />
          <span style={{ color: "#003366" }}>collaboration, and <span style={{ color: "#278A6D" }}> committed to Delivering</span></span> <br />
          <span style={{ color: "#278A6D" }}> real world impact.</span>
        </h1>
      <img
  style={{
    width: "100%", /* ensures it scales with the viewport */
    height: "auto", /* maintains the image's aspect ratio */
    minHeight: "450px", /* sets a smaller minimum height for larger screens */
    maxHeight: "200px", /* sets a maximum height to prevent it from being too tall */
    maxWidth: "1400px", /* sets a maximum width for larger screens */
    display: "block",
    margin: "0 auto",
    objectFit: "fill", /* ensures the image fills the space without distortion */
  }}
  src="/about.png"
  alt="A simple example image"
  className="my-image"
/>
        </section>
    </div>
  );
};


export default HeroSection;