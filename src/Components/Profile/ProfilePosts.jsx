import React from "react";
import ProfilePost from "./ProfilePost";
import style from "../../styles/Profile/ProfilePosts.module.css";

const ProfilePosts = () => {
  return (
    <section>
      <h2 className={style.heading}>Posts</h2>
      <div className={style.container}>
        <ProfilePost />
        <ProfilePost />
        <ProfilePost />
        <ProfilePost />
      </div>
    </section>
  );
};

export default ProfilePosts;
