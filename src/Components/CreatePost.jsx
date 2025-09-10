import userIcon from "../assets/user.svg";
import galleryIcon from "../assets/gallery.svg";
import gifIcon from "../assets/gif.svg";
import linkIcon from "../assets/link.svg";
import smileIcon from "../assets/smile.svg";
import style from "../styles/CreatePost.module.css";

import { createPost } from "../Services/PostService";
import { Post } from "../Models/Post";
import Button from "./Button";

async function addPost() {
  const text = document.getElementById("create-post-text").value;
  const post = new Post(
    1,
    0,
    0,
    "2020-12-13T18:08:59.921Z",
    text.toString(),
    0,
    0,
    ""
  );
  await createPost(post);
}

const CreatePost = () => {
  return (
    <div className={style.createPost}>
      <div className={"create-post-up"}>
        <img src={userIcon} alt="user icon" />
      </div>
      <div className={"create-post-mid"}>
        <textarea
          id={"create-post-text"}
          placeholder={"What's happening?"}
          className="create-post-input"
        ></textarea>
      </div>
      <div className={style.createPostDown}>
        <div className={"create-post-down-icons"}>
          <img src={galleryIcon} alt={"gallery"} />
          <img src={gifIcon} alt={"gif"} />
          <img src={linkIcon} alt={"link"} />
          <img src={smileIcon} alt={"smile"} />
        </div>
        <Button buttonName="Publish" onClick={addPost} />
      </div>
    </div>
  );
};

export default CreatePost;
