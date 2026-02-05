export const Buttonsignin = ({ value, onClick, color, backgroundColor }) => {
  return (
    <button
      style={{
        backgroundColor:backgroundColor,
        color: color,
        padding: "10px",
        width: "200px",
      }}
      onClick={onClick}
    >
      {value}
    </button>
  );
};
