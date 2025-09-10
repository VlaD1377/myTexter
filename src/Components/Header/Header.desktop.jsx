import React from "react";
import logo from "../../assets/logo.svg";
import userIcon from "../../assets/user.svg";
import SearchBar from "./SearchBar";
import CreatePostButtonDesktop from "../CreatePostButton/CreatePostButton.desktop";
import style from "../../styles/Header/Header.module.css";

const HeaderDesktop = () => {
  return (
    <header className={style.header}>
      <a href={"/home"}>
        <img src={logo} alt="myTexter logo"></img>
      </a>
      <SearchBar />
      <div className={style.user}>
        <a href={"/createPost"}>
          <CreatePostButtonDesktop />
        </a>
        {/*TODO: add logic: if user is not logged in - redirect to login page, else - open the profile*/}
        <a href={"/profile"}>
          {" "}
          <img src={userIcon} alt="user icon" />
        </a>
      </div>
    </header>
  );
};

export default HeaderDesktop;
