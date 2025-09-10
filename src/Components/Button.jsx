import React from "react";
import style from "../styles/Button.module.css";

const Button = (props) => {
  return (
    <button className={style.button} onClick={props.onClick}>
      {props.imgSrc && <img src={props.imgSrc} alt="" />}
      {props.buttonName}
    </button>
  );
};

export default Button;
