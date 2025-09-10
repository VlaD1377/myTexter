import React from "react";
import style from "../styles/Post.module.css";
import like from "../assets/like.svg";
import dislike from "../assets/dislike.svg";

const Post = (props) => {
  return (
    <div className={style.container}>
      <div className={style.sidebar}>
        <p className={style.like}>
          <img src={like} alt="" />
          {props.postData && props.postData.likes}
        </p>
        <p className={style.like}>
          <img src={dislike} alt="" />
          {props.postData && props.postData.dislikes}
        </p>
      </div>
      <div className={style.postContainer}>
        <div className={style.content}>
          <div className={"post"}>
            <p className={style.text}>
              {props.postData && props.postData.text}
            </p>
            <img src={props.postData.image} alt={""} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Post;
