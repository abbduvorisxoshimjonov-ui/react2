import "./Mentor.css"
import img from "../../assets/image 8.svg";
import img2 from "../../assets/image 9.svg";
import img3 from "../../assets/image 10.svg";
import img4 from "../../assets/image 11.svg";
import img5 from "../../assets/image 12.svg";


function Mentor() {
    return(
      <>
           <div className="mentor_imges">
            <img className="men_img" src={img} alt="" />
            <img className="men_img" src={img2} alt="" />
            <img className="men_img" src={img3} alt="" />
            <img className="men_img" src={img4} alt="" />
            <img className="men_img" src={img5} alt="" />
           </div>

      </>  
    )
}
export default Mentor