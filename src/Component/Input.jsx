import "../Css/Input.css";

const Input = (props) => {
  return (
    <input
      type={props.text}
      placeholder={props.placeholder}
      className={props.className}
    ></input>
  );
};

export default Input;