import "./Logo.css";
import logo20 from "../../assets/image 13.svg";
import logo21 from "../../assets/image 13 (1).svg";
import logo22 from "../../assets/image 13 (2).svg";
import logo23 from "../../assets/image 13 (3).svg";
import logo24 from "../../assets/image 13 (4).svg";

function Logo() {
  return (
    <div className="logo_title">
      <div className="logo_sec">
        <img className="logo_img" src={logo20} alt="" />
      </div>
      <div className="logo_sec">
        <img className="logo_img" src={logo21} alt="" />
      </div>
      <div className="logo_sec">
        <img className="logo_img" src={logo22} alt="" />
      </div>
      <div className="logo_sec">
        <img className="logo_img" src={logo23} alt="" />
      </div>
      <div className="logo_sec">
        <img className="logo_img" src={logo24} alt="" />
      </div>
    </div>
  );
}

export default Logo;
