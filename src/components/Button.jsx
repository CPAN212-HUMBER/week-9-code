const Button = (props) => {
  const { text, onClick } = props;
  return (
    <button className="btn" onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
