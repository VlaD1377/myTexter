import React from "react";
import style from "../../styles/Profile/ProfilePost.module.css";
import editIcon from "../../assets/edit.svg";
import deleteIcon from "../../assets/delete.svg";
import Button from "../Button";

const ProfilePost = () => {
  return (
    <article className={style.post}>
      <h3 className={style.title}>lorem inpsum</h3>
      <img src="" alt="" />
      <p className={style.text}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis
        molestie, dictum est a, mattis tellus. Sed dignissim, metus nec
        fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
        elit sed risus. Maecenas eget condimentum velit, sit amet feugiat
        lectus. Class aptent taciti sociosqu ad litora torquent per conubia
        nostra, per inceptos himenaeos.
      </p>
      <div className={style.buttons}>
        <Button imgSrc={editIcon} buttonName="Edit" />
        <Button imgSrc={deleteIcon} buttonName="Delete" />
      </div>
    </article>
  );
};

export default ProfilePost;
