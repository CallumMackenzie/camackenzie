import React from "react";
import { EmploymentRole } from "./Experience";

export const TitleCard = (props: {
  aboutCardRef: React.RefObject<HTMLDivElement>;
  titleCardRef: React.RefObject<HTMLDivElement>;
}) => (
  <section className="title" ref={props.titleCardRef}>
    <div className="title-content">
      <div className="terminal-window-bar"><span className="terminal-dots" aria-hidden="true">● ● ●</span><span>callum@portfolio: ~</span><span className="terminal-window-mode">zsh</span></div>
      <div className="title-layout">
        <div className="title-copy">
          <p className="terminal-command"><span>❯</span> whoami</p>
          <h1>Callum<br /><span>Mackenzie</span></h1>
          <p className="title-role">Software Engineer <span className="terminal-cursor" aria-hidden="true">▌</span></p>
          <p className="title-description">Computer Science &amp; Statistics @ UBC</p>
          <div className="title-links" aria-label="Contact and social links">
            <a href="https://github.com/CallumMackenzie" target="_blank" rel="noopener noreferrer">↗ github</a>
            <a href="https://www.linkedin.com/in/callum-ma/" target="_blank" rel="noopener noreferrer">↗ linkedin</a>
            <a href="mailto:callum@camackenzie.com">↗ email</a>
          </div>
        </div>
        <div className="title-photo-column">
          <div className="title-image-frame">
            <div className="terminal-file-label">~/images/callum.webp</div>
            <img className="title-photo" alt="Callum Mackenzie standing in front of a Japanese temple" loading="eager" src="/img/callum-portrait.webp" width="800" height="705" />
          </div>
          <div className="title-company-logos" aria-label="Companies I've worked with">
            {EmploymentRole.All.map((job) => (
              <span className="title-company-logo" key={job.company} title={job.company}>
                <img src={job.logoSrc} alt={`${job.company} logo`} />
              </span>
            ))}
          </div>
        </div>
      </div>
      <button className="terminal-next" onClick={() => props.aboutCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}>
        ↓ scroll to read more
      </button>
    </div>
  </section>
);
