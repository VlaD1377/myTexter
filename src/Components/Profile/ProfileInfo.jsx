import React from "react";
import userIcon from "../../assets/user.svg";
import editIcon from "../../assets/edit.svg";
import exitIcon from "../../assets/exit.svg";

import style from "../../styles/Profile/ProfileInfo.module.css";
import Statistics from "./Statistics";
import Button from "../Button";

const ProfileInfo = () => {
  return (
    <section className={style.profileInfo}>
      <img className={style.userIcon} src={userIcon} alt="User Icon" />

      <div className={style.main}>
        <h2 className={style.nickname}>Username</h2>

        <Statistics />

        <div className={style.buttons}>
          <Button imgSrc={editIcon} buttonName="Edit Profile" />
          <Button imgSrc={exitIcon} buttonName="Exit" />
        </div>
      </div>
    </section>
  );
};

export default ProfileInfo;
