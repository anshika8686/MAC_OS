import React from "react";
import MacWindows from "../MacWindows";
import './Spotify.scss'

const Spotify = () => {
  return (
    <MacWindows width="25vw">
      <div className="spotify-window">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/playlist/37i9dQZF1Eprxtd2O329Py?utm_source=generator&theme=0"
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </MacWindows>
  );
};

export default Spotify;
