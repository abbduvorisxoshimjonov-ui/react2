import "./Portfolio.css";
import logo8 from "../../assets/Frame 48096316.svg";
import logo9 from "../../assets/Group.svg";
import logo10 from "../../assets/Group (1).svg";

function Portfolio() {
  return (
    <>
    <div>
      <div className="port_title">
        <div className="port_text">
          <h1 className="port_h1">Portfolio</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Nunc viverra <br /> faucibus
            praesent elementum commodo.
          </p>
          <div className="port_box">
            <button className="port_btn">More Portfolio</button>
          </div>
        </div>

        <img className="port_img" src={logo8} alt="" />
      </div>
      </div>
      <div className="porto_imges">
        <img src={logo9} alt="" />
        <img src={logo10} alt=""  />
      </div>
    </>
  );
}

export default Portfolio;
