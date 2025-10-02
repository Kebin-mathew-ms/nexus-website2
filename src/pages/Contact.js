import React, { useState } from 'react';
import styles from './ContactPage.module.css';
 // Importing custom icons

// --- Idea: Use Formspree to handle submissions ---
// NOTE: Replace "YOUR_FORMSPREE_ENDPOINT" with your actual endpoint URL
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwprogwq";

const ContactPage = () => {
  const [status, setStatus] = useState('');

  // Handle form submission (client-side)
  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);

    setStatus('Sending...');

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('SUCCESS! Message sent.');
        form.reset();
      } else {
        const result = await response.json();
        if (result.errors) {
          setStatus('ERROR: ' + result.errors.map(e => e.message).join(", "));
        } else {
          setStatus('ERROR: Failed to send message.');
        }
      }
    } catch (error) {
      setStatus('ERROR: Could not connect to the server.');
    }
  };


  return (
    <div className={styles.contactPage}>
      {/* ======================= SECTION 1: CONTACT FORM ======================= */}
      <section className={styles.formSection}>
        <div className={styles.formContent}>
          <h1 className={styles.mainTitle}>
            From your vision to <span className={styles.subtitleLine}>our creation</span>
          </h1>
          <p className={styles.titleCatchphrase}>it clicks !</p>
        </div>
        
        <div className={styles.formContainer}>
          <form 
            className={styles.contactForm} 
            onSubmit={handleSubmit}
            action={FORMSPREE_ENDPOINT} // Action URL for backend processing
            method="POST"
          >
            {/* Input fields */}
            <input type="text" name="name" placeholder="Full name*" required />
            <input type="email" name="email" placeholder="Your Email*" required />
            <input type="text" name="country" placeholder="Country*" required />
            <input type="tel" name="mobile" placeholder="Mobile number*" required />
            <textarea name="message" placeholder="Your message (optional)"></textarea>

            {/* Privacy Checkbox */}
            <div className={styles.privacyCheckbox}>
              <input type="checkbox" id="privacy" name="privacy" required />
              <label htmlFor="privacy">
                By submitting this form, I agree to The Nexus's Privacy Policy
              </label>
            </div>

            <button type="submit" className={styles.submitButton}>
             SEND ENQUIRY
            </button>
            
            {/* Submission Status Message */}
            {status && <p className={styles.statusMessage}>{status}</p>}

          </form>
        </div>
      </section>

      {/* ======================= SECTION 2: OFFICE CARDS ======================= */}
      <section className={styles.offlineSection}>
        <div className={styles.offlineHeader}>
          <h2>Let's Take Our<span> <br/>Friendship Offline</span></h2>
          <p>
            If you think that our ideology can help drive your business, then let's schedule
            a cup of coffee at our office!
          </p>
        </div>

        <div className={styles.cardsContainer}>
          {/* Card 1: Mail Image and Enquiry */}
          <div className={styles.infoCard}>
            <div className={styles.cardIconBox}>
               <img 
                src="/mail.png" // Replace with the correct path to your PNG image
                alt="Business Enquiry Mail Icon" 
                className={styles.cardIconImage} // Add a new class for styling
              />
            </div>
            <h3 className={styles.cardTitle}>Business Enquiry</h3>
            <p className={styles.cardEmail}>info@nexushmj.com</p>
          </div>

          {/* Card 2: Map Image (Placeholder for map/location) */}
          
          <div className={styles.locationCard}>
            <img 
                src="/sharjah.png" // Placeholder for your map image (UAE/Sharjah)
                alt="Map of Sharjah, UAE" 
                className={styles.locationImage}
            />
            <p className={styles.locationText}>Sharjah</p>
          </div>
        </div>
      </section>
    </div>
  );
};






export default ContactPage;
