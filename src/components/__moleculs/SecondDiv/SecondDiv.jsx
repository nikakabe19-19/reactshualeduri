import TextDiv from "../../../components/__atoms/TextDiv/TextDiv";
import InputBox from "../inputbox/InputBox";
import image from "../../../assets/Group 15.png";
import { useState } from "react";
function SecondDiv() {
  const [number, setNumber] = useState("");

  return (
    <>
      <div className="second_div">
        <div className="card_box">
          <div className="first_card_box">
            <div className="oval_div">
              <div className="oval1_div"></div>
              <div className="oval_child"></div>
            </div>
            <div className="number_box">
              <InputBox number={number} setNumber={setNumber} />
            </div>
            <div className="jane_div">
              <input
                className="jane_div"
                type="number"
                placeholder="JANE APPLESEED                                                            00/00"
              />
            </div>
          </div>
          <div className="second_card_box">
            <div className="black_box"></div>
            <div className="grey_box">
              <input className="grey_box" type="number" id="" />
            </div>
            <img src={image} alt="" />
          </div>
        </div>
      </div>
      <div className="whitebox">
        <div className="smoll_box">
          <TextDiv name="Cardholder Name" text="e.g. Jane Appleseed" />
          <TextDiv name="Card Number" text=" e.g. 1234 5678 9123 0000" />
          <div className="two_box">
            <input className="input_box" type="number" />

            <input className="input_box" type="number" />

            <div className="age_box">
              <input className="age_box" type="number" />
            </div>
          </div>
          <div className="last_box">
            <button className="last_box">
              <h1 className="conf_box">CONFIRM</h1>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export default SecondDiv;
