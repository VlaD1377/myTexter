import React from "react";
import Comment from "./Comment";
import CommentPrompt from "./CommentPrompt";
import style from "../../styles/CommentSection/CommentSection.module.css";

const CommentSection = (props) => {
  return (
    <section className={style.commentSection}>
      <h2>Comments:</h2>
      {props.comments.map((c) => (
        <Comment userId={c.userId} text={c.text} />
      ))}
      <CommentPrompt />
    </section>
  );
};

export default CommentSection;
