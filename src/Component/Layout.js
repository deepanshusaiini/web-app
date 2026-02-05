import React from "react";
// import { HEADER,HOME } from "../assets/strings";
// import { STRINGS } from "../assets/Strings";
function Layout() {
  return (
    <div className="contain">
      {/* <div className="first">{STRINGS.HEADER}</div> */}
 
      <div className="second">

        {/* <p>{STRINGS.home}</p> */}
        {/* <p>{STRINGS.ABOUT}</p> */}
        <p>Contact</p>
        <p>History</p>
        <p>Help</p>
      </div>
      <div className="third">
        {/* {STRINGS.DESCRIPTION} */}
      </div>

      <div className="fourth">
        {/* {STRINGS.FOOTER} */}
        {/* <marquee> @GeeksforGeeks, Sanchhaya Education Private Limited, All rights reserved </marquee> */}
      </div>
      {/* <div className="fifth">item5</div>
        <div className="six">item6</div>
        <div className="seven">item7</div>
        <div className="eight">item8</div>
        <div className="nine">item9</div> */}
    </div>
  );
}
export default Layout;
