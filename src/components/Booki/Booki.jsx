import "./Booki.css";

function Booki() {
  return (
    <div className="boki_title">
      <div className="boki_sizi">
        <p className="boki_p">Testimonials ____</p>
        <h1 className="boki_text">
          Book a meeting <br /> with us
        </h1>
        <p className="boki_p">
          Mattis ornare tincidunt tempus mattis mi vel auctor ipsum <br />{" "}
          venenatis. Tellus nunc scelerisque dictum sagittis euismod urna <br />{" "}
          egestas quam. In ornare nisl leo odio magna.
        </p>
      </div>
      <div className="boki_box">
        <input placeholder="Name" className="inp1" type="text" />
        <input placeholder="Email" className="inp1" type="text" />
        <input placeholder="Phone (Optional)" className="inp1" type="text" />
        <input placeholder="Tall us about the project you are working on (Optional)" className="inp2" type="text" />
        <button className="boki_btn">Submit</button>
      </div>
    </div>
  );
}

export default Booki;
