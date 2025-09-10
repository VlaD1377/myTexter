import React from "react";
import userIcon from "../../assets/user.svg";
import style from "../../styles/CommentSection/Comment.module.css";

const Comment = (props) => {
  return (
    <div className={style.comment}>
      <img src={userIcon} alt="" className={style.user} />
      <div>
        <h3>{props.userId}</h3>
        <p>{props.text}</p>
      </div>
    </div>
  );
};

export default Comment;
