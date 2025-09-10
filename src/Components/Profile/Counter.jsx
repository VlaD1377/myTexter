import React from "react";
import style from "../../styles/Profile/Counter.module.css";

const Counter = (props) => {
  return (
    <div className={style.counter}>
      <p>{props.name}</p>
      <p>{props.count}</p>
    </div>
  );
};

export default Counter;
