import { regUser, User } from "../Services/UserService";
import style from "../styles/Form.module.css";

async function registerUser(event) {
  event.preventDefault();
  let login = document.getElementById("reg-login").value;
  let email = document.getElementById("reg-email").value;
  let password = document.getElementById("reg-password").value;
  let user = new User(login, email, password);
  await regUser(user);
  window.location.replace("/registrationSuccess");
}

const Register = () => {
  return (
    <div className={style.container}>
      <form className={style.form} onSubmit={registerUser}>
        <h2 className={style.heading}>Create new account</h2>
        <label className={style.label}>
          Login*
          <input className={style.input} type={"text"} name={"login"} />
        </label>
        <label className={style.label}>
          Email*
          <input className={style.input} type={"text"} name={"email"} />
        </label>
        <label className={style.label}>
          Nickname*
          <input className={style.input} type={"text"} name={"nickname"} />
        </label>
        <label className={style.label}>
          Password*
          <input className={style.input} type={"password"} name={"password"} />
        </label>
        <label className={style.label}>
          Confirm Password*
          <input className={style.input} type={"password"} />
        </label>
        <input className={style.submit} type={"submit"} value={"Register"} />
      </form>
      <p className={style.ahaa}>Already have an account?</p>
      <a className={style.ref} href={"login"}>
        Log in
      </a>
    </div>
  );
};

export default Register;
