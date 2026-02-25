function InputBox({ number }) {
  return (
    <>
      <div className="number_box">
        <input
          className="number_box"
          type="number"
          value={number}
          onChange={(e) => {
            number(e.target.value);
          }}
        />
      </div>
    </>
  );
}
export default InputBox;
