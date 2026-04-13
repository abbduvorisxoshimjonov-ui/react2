import logo from "../../assets/Component 3.svg";
import logo2 from "../../assets/Frame 48096222.svg";
import "./Navbar.css";
const Navbar = () => {
  return (
    <>
      <div className="ota">
        <img src={logo} alt="" />

        <div className="title">
          <a href="">About</a>
          <div className="box">
            <a href="">IT Services</a>
            <img src={logo2} alt="" />
          </div>

          <a href="">Portfolio</a>

          <button className="btn">Contact Us</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
