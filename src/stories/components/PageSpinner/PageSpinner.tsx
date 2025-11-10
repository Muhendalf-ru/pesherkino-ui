import React from 'react';
import styles from './PageSpinner.module.scss';

interface PageSpinnerProps {
  size?: number; // размер спиннера в пикселях
  variant?: 'small' | 'default' | 'large'; // вариант размера спиннера
}

export const PageSpinner: React.FC<PageSpinnerProps> = ({ size = 50, variant = 'default' }) => {
  const containerSize = Math.floor(size * 1.8);
  return (
    <div className={styles.wrapper}>
      <div
        className={`${styles.planetContainer} ${styles[variant]}`}
        style={{ width: containerSize, height: containerSize }}>
        <div className={styles.planet} style={{ width: size, height: size }} />
        <div className={styles.ringFront} />
      </div>
      <p className={styles.subtext}>Ищем по всем планетам ради вас</p>
    </div>
  );
};
