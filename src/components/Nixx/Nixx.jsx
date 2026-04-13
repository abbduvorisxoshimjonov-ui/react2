import "./Nixx.css";
import Nix from "../../assets/bxs_phone.svg";
import Nix2 from "../../assets/ant-design_mail-filled.svg";
import Nix3 from "../../assets/material-symbols_location-on-rounded.svg";
import Nix4 from "../../assets/Frame 48096261.svg";

function Nixx() {
  return (
    <div className="Nix_title">
      <img className="nix_images" src={Nix4} alt="" />
      <div className="nix_boxes">
        <div className="nix_div">
          <img className="nix_img" src={Nix} alt="" />
          <p className="nix_p">+92 300 1234567</p>
        </div>
        <div className="nix_div">
          <img className="nix_img" src={Nix2} alt="" />
          <p className="nix_p">info@nixxsol.com</p>
        </div>
        <div className="nix_div">
          <img className="nix_img" src={Nix3} alt="" />
          <p className="nix_p">
            Lorem ipsum dolor sit amet consectetur. Dui <br /> libero lectus
            pulvinar mattis a.
          </p>
        </div>
      </div>

      <div className="nix_boxes2">
        <div className="nix_ps">
          <p className="nix_text">About</p>
          <p className="nix_text">Services</p>
          <p className="nix_text">Portfolio</p>
          <p className="nix_text">Contact us</p>
        </div>
        <div className="nix_boxes3">
          <h1 className="nix_end">Stay in Conection</h1>
          <div className="nix_footer">
            <div className="input_wrapper">
              <input
                className="nix_input"
                placeholder="Email Address"
                type="text"
              />
              <button className="nix_button">Contact Us</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nixx;
