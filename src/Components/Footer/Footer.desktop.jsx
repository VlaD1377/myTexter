import React from "react";
import style from "../../styles/Footer.module.css";

const FooterDesktop = () => {
  return (
    <footer className={style.footer}>
      <nav>
        <ul>
          <li>NAVIGATION</li>
          <li>ABOUT US</li>
          <li>FOLLOW US</li>
        </ul>
      </nav>
    </footer>
  );
};

export default FooterDesktop;
