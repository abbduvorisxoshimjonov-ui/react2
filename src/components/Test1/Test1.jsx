import "./Test1.css";
import img5 from "../../assets/Rectangle 1358.svg";
import logo9 from "../../assets/Group.svg";
import logo10 from "../../assets/Group (1).svg";

function Text1() {
  return (
    <div>
      <div className="text1_title">
        <div className="TITLEE">
          <h1 className="text1_text">Testimonials</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur. Nunc viverra <br /> faucibus
            praesent elementum commodo.
          </p>
          <button className="text1_btn">Explore More</button>
        </div>
        <section className="sect">
          <div>
            <img className="text1_imges" src={img5} alt="" />
          </div>

          <div className="text1_texts">
            <h1 className="sec_h1">Adam Smith</h1>
            <p>
              “Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br />{" "}
              Imperdiet proin ut urna sit. Varius sed euismod at est, <br />{" "}
              commodo sociis dolor. Elit, suspendisse leo id in eu ut <br />{" "}
              arcu, malesuada. Nibh suspendisse mauris amet, facilisi. <br />{" "}
              Elit, suspendisse leo id in eu ut arcu, malesuada. Nibh <br />{" "}
              suspendisse mauris amet, facilisi <br />
              Nibh suspendisse mauris amet, facilisi. Elit, suspendisse <br />{" "}
              leo id in eu ut arcu.”
            </p>
          </div>
        </section>
      </div>
     
      <div className="text1__images">
        <img src={logo9} alt="" />
        <img src={logo10} alt="" />
      </div>
      
    </div>
  );
}

export default Text1;
