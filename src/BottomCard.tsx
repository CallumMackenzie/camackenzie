import React from "react";
import { useLocalClock } from "./useLocalClock";

type Section = {
  name: string;
  ref: React.RefObject<HTMLDivElement>;
};

export const BottomCard = (props: {
  titleCardRef: React.RefObject<HTMLDivElement>;
  aboutCardRef: React.RefObject<HTMLDivElement>;
  experienceCardRef: React.RefObject<HTMLDivElement>;
  resumeCardRef: React.RefObject<HTMLDivElement>;
}) => {
  const { time, date } = useLocalClock();
  const [active, setActive] = React.useState("home");
  const sections: Section[] = [
    { name: "home", ref: props.titleCardRef },
    { name: "about", ref: props.aboutCardRef },
    { name: "experience", ref: props.experienceCardRef },
    { name: "resume", ref: props.resumeCardRef },
  ];

  React.useEffect(() => {
    const updateActive = () => {
      let current = "home";
      for (const section of sections) {
        if (section.ref.current && section.ref.current.getBoundingClientRect().top <= window.innerHeight * 0.5) {
          current = section.name;
        }
      }
      setActive(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
    // The section refs are stable for the lifetime of this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav className="tmux-bar" aria-label="Site sections">
      <span className="tmux-session">[camackenzie]</span>
      <div className="tmux-panes">
        {sections.map((section, index) => (
          <button
            key={section.name}
            type="button"
            className={`tmux-pane${active === section.name ? " is-active" : ""}`}
            aria-current={active === section.name ? "page" : undefined}
            onClick={() => section.ref.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
          >
            {index}:{section.name}{active === section.name ? "*" : ""}
          </button>
        ))}
      </div>
      <time className="tmux-datetime" aria-label="Local date and time">{time} {date}</time>
    </nav>
  );
};
