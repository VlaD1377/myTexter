import React from "react";
import plus from "../../assets/plus.svg";
import style from "../../styles/Header/CreatePostButton.module.css";

const CreatePostButtonDesktop = () => {
  return (
    <button className={style.createPostButton}>
      <img src={plus} alt="" />
      &nbsp; Create post
    </button>
  );
};

export default CreatePostButtonDesktop;
