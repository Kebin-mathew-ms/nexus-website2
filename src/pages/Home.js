import React from 'react';
import WhoWeAreSection from '../components/WhoWeAreSection';
import TestimonialCard from '../components/TestimonialCard';

function Home() {
 
  const testimonials = [
  {
    quote: "The quality of materials and on-time delivery from Nexus has been exceptional. Their trading services have become an integral part of our supply chain.",
    name: "Mohammed Al-Farsi",
    title: "Operations Director, Gulf Builders"
  },
  {
    quote: "Working with Nexus has been a game-changer for our business. Their consultancy and expertise have provided clear direction, leading to remarkable growth and efficiency.",
    name: "Jane Doe",
    title: "CEO, Tech Solutions Inc."
  }
];

  return (
    <div>
      <section style={{ textAlign: "left", padding: "50px" }}>
        <h1 style={{ lineHeight: "1.4em" }}>
          <span style={{ color: "#003366" }}>Your Trusted Partner in Trading</span> <br />
          <span style={{ color: "#003366" }}>Consultancy,<span style={{ color: "#278A6D" }}> Manpower & Training</span></span> <br />
          <span style={{ color: "#278A6D" }}>Solutions</span>
        </h1>
        <p style={{ maxWidth: "700px", fontSize: "20px",lineHeight:"1.5" }}>
          From trading and e-commerce to consultancy, manpower, and training,
          we provide the expertise and resources you need to drive growth,
          efficiency, and success—all under one roof.
        </p>
     <img 
  style={{ 
    maxWidth: "1500px",
    width: "100%", /* ensures it scales down on smaller screens */
    height: "auto", /* CRITICAL: allows the image to scale without being cropped */
    display: "block", /* removes default spacing below the image */
    margin: "0 auto"
     /* centers the image on the page */
  }}
  src="/pic2.png" 
  alt="A simple example image" 
  className="my-image"
/>
      </section>

   <WhoWeAreSection />
      
      <section> 
        <div className="container">
          <div className="card">
            <div className="left-block">GT</div>
            <div className="right-block">
              <h2>General Trading</h2>
              <ul>
                <li>Pipes & Fittings Solutions</li>
                <li>Aluminum Products & Solutions</li>
                <li>Stainless Steel Products & Solutions</li>
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="left-block">TS</div>
            <div className="right-block">
              <h2>Technical Consultancy Services</h2>
              <ul>
                <li>Architecture Engineering</li>
                <li>Project Management</li>
                <li>Material Consultancy</li>
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="left-block">IT</div>
            <div className="right-block">
              <h2>Industrial Training</h2>
              <ul>
                <li>Sales Training</li>
                <li>Technical Training</li>
                <li>Occupational Training</li>
                <li>Personal Development Training</li>
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="left-block">MA</div>
            <div className="right-block">
              <h2>Manpower Assistance</h2>
              <ul>
                <li>Skilled & Unskilled Labour</li>
                <li>On Site Technical Support</li>
                <li>Recruitment And Personal Assistants</li>
                <li>Personal Competency Development Training</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
     <div className="testimonials-section">
      <h2 className="section-title">What Our Clients Say</h2>
      <p style={{ lineHeight:1.5 }}>Don't just take our word for it. Here's what our clients have to say<span> <br/>about our services and solutions.</span></p>
      <div className="cards-container">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            quote={testimonial.quote}
            name={testimonial.name}
            title={testimonial.title}
          />
        ))}
      </div>
    </div>
    </div>
  );
}

export default Home;