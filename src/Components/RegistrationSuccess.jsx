import PostTick from "../assets/post_tick.svg";
import "../styles/RegistrationSuccess.css";

const RegistrationSuccess = () => {
  return (
    <div className={"success-container"}>
      <img src={PostTick} alt={"Post tick"} />
      <h1>Registration Success</h1>
      <p>Thank you! Your account has been created!</p>
    </div>
  );
};

export default RegistrationSuccess;
