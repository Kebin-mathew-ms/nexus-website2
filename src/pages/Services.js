import React from "react";
import IdeaLabBanner from '../components/IdeaLabBanner';

function Services() {
  return (
  <div>
     <section style={{ textAlign: "left", padding: "50px" }}>
        <h1 style={{ lineHeight: "1.4em" }}>
          <span style={{ color: "#003366" }}>Work with people who</span> <br />
          <span style={{ color: "#003366" }}>think differently</span>
        </h1>
        <p style={{ maxWidth: "700px", fontSize: "20px" }}>
         Explore our superpowers...
        </p>
        </section>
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
            <div className="left-block">TA</div>
            <div className="right-block">
              <h2>Talent Acquisition</h2>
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
       <IdeaLabBanner />

  </div>
        
  );
}

export default Services;
