import React from 'react';
import styles from './style/BusinessGrowthSection.module.css';

const BusinessGrowthSection = () => {
  return (
    <section className={styles.growthSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.imageContainer}>
          <img src="/woking.png" alt="Business Growth" className={styles.growthImage} />
        </div>
        <div className={styles.textContainer}>
          <h2 className={styles.sectionTitle}>Driving Business Growth with Smart Solutions</h2>
          <p className={styles.sectionText}>
            We believe in providing more than just services—we deliver reliable resources, expert guidance, and skilled professionals who help businesses achieve sustained growth. By combining an in-depth knowledge with modern approaches, we ensure efficiency, cost-effectiveness, and long-term sustainability.
          </p>
          <p className={styles.sectionText}>
            Our goal is simple: to be your trusted partner in success, offering practical, future-ready solutions that help you overcome challenges and unlock new opportunities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BusinessGrowthSection;