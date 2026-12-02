import useInView from "../../hooks/useInView";
import "./RevealCol.css";

// A grid column whose content rises into view when scrolled to.
// index sets the stagger: columns in the same row of three start 90 ms apart.
// (index % 3 keeps the longest wait at 180 ms however many cards there are.)
function RevealCol({ index = 0, children }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`col reveal-col${inView ? " is-visible" : ""}`}
      style={{ "--i": index % 3 }}
    >
      {children}
    </div>
  );
}

export default RevealCol;
