import React from 'react';

function WhoWeAreSection() {
  return (
    <section style={{ padding: "50px", backgroundColor: "#F8F8F8", color: "black" }}>
      <div 
        style={{ 
          display: "flex", 
          flexDirection: "column",
          alignItems: "flex-start",
          /* Removed maxWidth and margin for full-width layout */
        }}
      >
        {/* Title */}
        <h2 style={{ fontSize: "36px", fontWeight: "700", fontFamily: "Poppins, sans-serif", marginBottom: "40px", textAlign: "left" ,color:"#003366"}}>
          Who We Are
        </h2>

        {/* Content Wrapper */}
        <div 
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: "40px",
            flexWrap: "wrap",
            justifyContent: "flex-start"
          }}
        >
          {/* Left side (image) */}
          <div className="who-we-are-image" style={{ flex: "1 1 300px", minWidth: "280px" }}>
            <img 
              src="/second.jpg" 
              alt="Office Interior" 
              style={{ 
                width: "100%", 
                height: "auto", 
                borderRadius: "12px", 
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                transition: "transform 0.7s ease-in-out" 
              }} 
              onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* Right side (text content) */}
          <div className="who-we-are-text" style={{ flex: "1 1 700px", minWidth: "300px" }}>
            <p style={{ fontSize: "18px", fontFamily: "Poppins, sans-serif", lineHeight: "1.8", marginBottom: "20px",color:"#333333" }}>
              At NEXUS HMJ, we deliver complete business solutions under one roof—
              covering trading, e-commerce, consultancy, manpower, and industrial training. 
              We collaborate with consultants, contractors, developers, and organizations 
              to provide reliable resources, expert guidance, and skilled professionals 
              that drive efficiency, performance, and growth.
            </p>
            <p style={{ fontSize: "18px", fontFamily: "Poppins, sans-serif", lineHeight: "1.8",color:"#333333" }}>
              Our mission is to be your trusted partner in business growth and success. 
              We combine industry knowledge, technical expertise, and innovative approaches 
              to provide solutions that address your specific challenges and opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhoWeAreSection;