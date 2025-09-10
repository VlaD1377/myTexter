import React from "react";
import logo from "../../assets/logo.svg";
import SearchBar from "./SearchBar";

const HeaderMobile = () => {
  return (
    <header>
      <img src={logo} alt="myTexter logo"></img>
      <SearchBar />
    </header>
  );
};

export default HeaderMobile;
