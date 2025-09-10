import React from "react";
import Counter from "./Counter";
import style from "../../styles/Profile/Statistics.module.css";

const Statistics = () => {
  return (
    <div className={style.statistics}>
      <Counter name="Posts" count={3} />
      <Counter name="Posts" count={0} />
      <Counter name="Posts" count={0} />
      <Counter name="Posts" count={0} />
    </div>
  );
};

export default Statistics;
