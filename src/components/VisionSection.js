import React from 'react';
import styles from './style/VisionSection.module.css';

const VisionSection = () => {
  return (
    <section className={styles.visionSection}>
      <h2 className={styles.sectionTitle}>Our Vision & Mission</h2>
      <div className={styles.cardsContainer}>
        {/* Card 1 */}
        <div className={`${styles.visionCard} ${styles.card1}`}>
          <span className={styles.cardNumber}>01</span>
          <h3 className={styles.cardTitle}>Innovation</h3>
          <p className={styles.cardText}>
            By utilizing state-of-the-art BIM technology, we optimize complex processes to perfect workflows, improve collaboration, and deliver exceptional results.
          </p>
        </div>

        {/* Card 2 - Staggered */}
        <div className={`${styles.visionCard} ${styles.card2}`}>
          <span className={styles.cardNumber}>02</span>
          <h3 className={styles.cardTitle}>Optimisation</h3>
          <p className={styles.cardText}>
            Our experts streamline complex designs into smart, data-driven solutions that optimize every stage of the construction process.
          </p>
        </div>

        {/* Card 3 */}
        <div className={`${styles.visionCard} ${styles.card3}`}>
          <span className={styles.cardNumber}>03</span>
          <h3 className={styles.cardTitle}>Futuristic</h3>
          <p className={styles.cardText}>
            We focus on quality, efficiency, and sustainability, and we are shaping the future of construction, one groundbreaking project at a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;