import React from "react";
import "./Footer.scss";

const Footer = () => {
  return (
    <div>
      <footer className="footer">
        <div className="icon calender ">
          <img alt="icon" src="./doc-icons/calender.svg" />
        </div>
        <div className="icon cli">
          <img alt="icon" src="./doc-icons/cli.svg" />
        </div>
        <div className="icon github">
          <img alt="icon" src="./doc-icons/github.svg" />
        </div>
        <div className="icon link ">
          <img alt="icon" src="./doc-icons/link.svg" />
        </div>
        <div className="icon mail">
          <img alt="icon" src="./doc-icons/mail.svg" />
        </div>
        <div className="icon pdf">
          <img alt="icon" src="./doc-icons/pdf.svg" />
        </div>
        <div className="icon note">
          <img alt="icon" src="./doc-icons/note.svg" />
        </div>
        <div className="icon spotify">
          <img alt="icon" src="./doc-icons/spotify.svg" />
        </div>
      </footer>
    </div>
  );
};

export default Footer;
