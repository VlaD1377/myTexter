import { logUser } from "../Services/UserService";
import style from "../styles/Form.module.css";

const Login = () => {
  const onSubmit = (e) => {
    e.preventDefault();
    let lgn = document.getElementsById("login").value;
    let pwd = document.getElementsById("password").value;
    logUser(lgn, pwd);
  };
  return (
    <div className={style.container}>
      <form className={style.form} onSubmit={onSubmit}>
        <h2 className={style.heading}>Login to your account</h2>
        <div>
          <label className={style.label}>Login*</label>
          <input id="login" className={style.input} type="login" />
          <label className={style.label}>Password</label>
          <input id="password" className={style.input} type="password" />
          <button className={style.submit} type="submit">
            LOGIN
          </button>
        </div>
        <p className={style.ahaa}>Don't have account yet?</p>
        <a className={style.ref} href={"register"}>
          Register
        </a>
      </form>
    </div>
  );
};

export default Login;
