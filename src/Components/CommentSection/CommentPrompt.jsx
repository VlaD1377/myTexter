import React from "react";
import inputArrow from "../../assets/input_arrow.svg";
import style from "../../styles/CommentSection/CommentPrompt.module.css";

const CommentPrompt = () => {
  return (
    <div className={style.commentPrompt}>
      <input type="text" placeholder="Add a comment..." />
      <button>
        <img src={inputArrow} alt="Add comment" />
      </button>
    </div>
  );
};

export default CommentPrompt;
