import React from "react";
import styles from "./styles.module.scss";

import qvexIcon from "../../assets/icons/qvexIcon.svg";
import madeInUkraine from "../../assets/icons/madeInUkraine.svg";
import masterCard from "../../assets/icons/masterCard.svg";
import visa from "../../assets/icons/visa.svg";
import applePay from "../../assets/icons/applePay.svg";
import googlePay from "../../assets/icons/googlePay.svg";

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.leftBlock}>
          <img src={qvexIcon} alt="qvex" className={styles.qvexIcon} />
          <div className={styles.madeInUkraineWrapper}>
            <img src={madeInUkraine} alt="made in Ukraine" />
          </div>
          <span className={styles.copyright}>
            AQVEX © 2026 | Все права защищены
          </span>
        </div>

        <div className={styles.rightBlock}>
          <img src={masterCard} alt="MasterCard" />
          <img src={visa} alt="Visa" />
          <img src={applePay} alt="Apple Pay" />
          <img src={googlePay} alt="Google Pay" />
        </div>
      </div>
    </footer>
  );
};