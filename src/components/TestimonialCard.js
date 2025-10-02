import React from 'react';
import styles from './style/TestimonialCard.module.css';

const TestimonialCard = ({ quote, name, title }) => {
  return (
    <div className={styles.card}>
      <div className={styles.quoteIcon}>
        🙸
      </div>
      <div className={styles.cardContent}>
        <p className={styles.quoteText}>{quote}</p>
        <div className={styles.authorSection}>
          
          <div className={styles.authorInfo}>
            <p className={styles.authorName}>{name}</p>
            <p className={styles.authorTitle}>{title}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;