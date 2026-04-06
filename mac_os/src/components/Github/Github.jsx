import React from "react";
import "./Github.scss";
import MacWindows from "../Windows/MacWindows";

const Github = ({ projectData = [] }) => {
  console.log(projectData);

  return (
    <MacWindows>
      <div className="card-container">
        {projectData.map((elem, index) => (
          <div className="card" key={index}>
            <div
              className="card-cover"
              style={{ backgroundImage: `url(${elem.image})` }}
            ></div>

            <div className="card-info">
              <h2>{elem.title}</h2>
              <p>{elem.description}</p>
            </div>

            <div className="card-tags">
              {elem.tags.map((tag, i) => (
                <div className="tag" key={i}>
                  <h1>{tag}</h1>
                </div>
              ))}
            </div>

            <div className="card-link">
              <a href={elem.repolink} target="_blank" rel="noopener noreferrer">
                Repository
              </a>

              {elem.demolink ? (
    <a href={elem.demolink} target="_blank" rel="noopener noreferrer">
      Demo
    </a>
  ) : null}
</div>
            </div>
        ))}
      </div>
    </MacWindows>
  );
};

export default Github;



