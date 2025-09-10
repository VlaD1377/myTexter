import React from "react";
import loupe from "../../assets/loupe.svg";
import style from "../../styles/Header/SearchBar.module.css";

const SearchBar = () => {
  return (
    <div className={style.searchBar}>
      <input type="search" placeholder="Search..."></input>
      <button>
        <img src={loupe} alt="" />
      </button>
    </div>
  );
};

export default SearchBar;
