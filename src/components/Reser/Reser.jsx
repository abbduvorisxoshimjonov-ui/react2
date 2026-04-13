import "./Reser.css";
import reser from "../../assets/Vector.svg";
import reser2 from "../../assets/Vector (1).svg";
import reser3 from "../../assets/Vector (2).svg";

function Reser() {
  return (
    <div className="reser_title">
      <h1 className="reser_text">© 2022 Nixxsol All Rights Reserved.</h1>
      <div className="reser_img">
        <img src={reser} alt="" />
        <img src={reser2} alt="" />
        <img src={reser3} alt="" />
      </div>
    </div>
  );
}
export default Reser;
