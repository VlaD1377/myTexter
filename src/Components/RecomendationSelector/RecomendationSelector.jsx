import React from "react";
import FollowingButton from "./FollowingButton";
import ForYouButton from "./ForYouButton";
import style from "../../styles/RecomendationSelector/RecomendationSelector.module.css";

const RecomendationSelector = () => {
  return (
    <div className={style.recomendationSelector}>
      <ForYouButton />
      <FollowingButton />
    </div>
  );
};

export default RecomendationSelector;
