import "./About.css";
import logo4 from "../assets/100+.svg";
import logo5 from "../assets/05+.svg";
import logo6 from "../assets/50+.svg";

function About() {
  return (
    <>
      <div className="boxes">
        <h1 className="text2">
          About <br /> Company
        </h1>
        <div className="texts">
          <p className="text_p">
            Lorem ipsum dolor sit amet consectetur. <br /> Vestibulum nascetur
            vitae sapien
          </p>
          <p>
            Mattis ornare tincidunt tempus mattis mi vel auctor ipsum venenatis.
            Tellus nunc <br /> scelerisque dictum sagittis euismod urna egestas
            quam. In ornare nisl leo odio <br /> magna.
          </p>
          <div className="main_con">
            <div>
              <img className="main_img" src={logo4} alt="" />
              <p>Happy Clients</p>
            </div>
            <div>
              <img className="main_img" src={logo5} alt="" />
              <p>Years in business</p>
            </div>
            <div>
              <img className="main_img" src={logo6} alt="" />
              <p>Total Memebers</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
