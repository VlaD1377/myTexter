import style from "../styles/ProfileEdit.module.css";
import Button from "./Button";
import saveIcon from "../assets/save.svg";
import closeIcon from "../assets/close.svg";
import uploadIcon from "../assets/upload.svg";
import userIcon from "../assets/user.svg";

const ProfileEdit = () => {
  return (
    <main className={style.container}>
      <div className={style.user}>
        <img className={style.userIcon} src={userIcon} alt="" />
        <Button imgSrc={uploadIcon} buttonName="Upload" />
      </div>
      <form className={style.form}>
        <h2 className={style.heading}>Change your profile</h2>
        <label className={style.label}>
          Nickname
          <input className={style.input} type={"text"} name={"login"} />
        </label>
        <label className={style.label}>
          Email
          <input className={style.input} type={"text"} name={"email"} />
        </label>
        <label className={style.label}>
          Password
          <input className={style.input} type={"password"} name={"password"} />
        </label>
        <label className={style.label}>
          Confirm Password
          <input className={style.input} type={"password"} />
        </label>
        <div className={style.buttons}>
          <Button type={"submit"} imgSrc={saveIcon} buttonName="Edit Profile" />
          <Button imgSrc={closeIcon} buttonName="Exit" />
        </div>
      </form>
    </main>
  );
};

export default ProfileEdit;
