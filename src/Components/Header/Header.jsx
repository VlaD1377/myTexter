import React from "react";
import HeaderMobile from "./Header.mobile";
import HeaderDesktop from "./Header.desktop";

const isMobile = () => {
  return navigator.platform === "iPhone" || navigator.platform === "Android";
};

const Header = () => {
  return <>{isMobile() ? <HeaderMobile /> : <HeaderDesktop />}</>;
};

export default Header;
