import styles from "./Button.module.scss";

const Button = (props) => {
  const { children, className = "", type = "button", onClick, isDisabled } = props;

  return (
    <button className={`${styles.button} ${className}`} type={type} onClick={onClick} disabled={isDisabled}>
      {children}
    </button>
  );
};

export default Button;
