import React from "react";
import FooterDesktop from "./Footer.desktop";
import FooterMobile from "./Footer.mobile";

const isMobile = () => {
  return navigator.platform === "iPhone" || navigator.platform === "Android";
};

const Header = () => {
  return <>{isMobile() ? <FooterMobile /> : <FooterDesktop />}</>;
};

export default Header;
