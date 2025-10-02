import React from 'react';
import styles from './style/IdeaLabBanner.module.css';

const IdeaLabBanner = () => {
  return (
    <div className="container" style={{ margin: '30px auto' }}>
      <section className={styles.banner}>
        <div className={styles.illustrationContainer}>
          <img
            src="/gra.png" 
            alt="Idea Lab Illustration"
            className={styles.illustrationImage}
          />
        </div>
        
        <div className={styles.contentWrapper}>
          <h2 className={styles.title}>
            What sparks are flying in <span><br />your idea lab these</span><br /><span> days?</span>
          </h2>
          <p className={styles.subtitle}>
            What challenges or chances are currently aligning <span><br />in your team's constellation?</span>
          </p>
          <button className={styles.collaborateButton}>
            LET'S COLLABORATE
          </button>
        </div>
      </section>
    </div>
  );
};

export default IdeaLabBanner;