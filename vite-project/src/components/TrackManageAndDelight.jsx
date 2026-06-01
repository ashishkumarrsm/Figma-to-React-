import React from "react";
import "./TrackManageAndDelight.css";
const TrackManageAndDelight = () => {
  return (
    <>
      {/* main Container */}

      <div className="main-container">
        {/* left */}
        <div className="left">
          <h2>
            Track, Manage, and
            <br /> <span className="span2">Delight</span>{" "}
          </h2>
          <p>
            Tickets done right. Along with the rest—billing, documentation,
            forms, client portal & more. 🤝
          </p>
        </div>
        {/* right */}
        <div className="right">
          <div>
            <img
              src="./src/assets/Background.png"
              alt="Track, Manage, and Delight"
            />
          </div>
        </div>
      </div>







      <div className="main-container">
        {/* right */}
        <div className="right">
          <div>
            <img
              src="./src/assets/Background 2.png"
              alt="Track, Manage, and Delight"
            />
          </div>
        </div>

        {/* left */}
        <div className="left">
          <h2>
            <span className="span2">  Automate </span> 
         your way out of a job
          </h2>
          <p>
          Just don't tell anyone 🤫. Automate repetitive tasks, monitor your systems in real-time, and integrate with the tools you already use.
          </p>
        </div>
      </div>
    </>
  );
};

export default TrackManageAndDelight;
