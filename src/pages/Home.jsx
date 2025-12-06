import React, { useRef } from "react";
import { schedule2026 } from "../data/schedule-2026";
import SlotCard from "../components/SlotCard/SlotCard";
import "./Home.css";

export default function Home() {
  const scrollRef = useRef(null);

  const scrollNext = () => {
    if (!scrollRef.current) return;

    const card = scrollRef.current.querySelector(".scroll-item");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    scrollRef.current.scrollBy({ left: cardWidth + 60, behavior: "smooth" });
  };

  const scrollPrev = () => {
    if (!scrollRef.current) return;

    const card = scrollRef.current.querySelector(".scroll-item");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    scrollRef.current.scrollBy({ left: -(cardWidth + 60), behavior: "smooth" });
  };

  return (
    <div className="home-wrapper">
      <div className="scroll-container">

        <button className="arrow-btn left" onClick={scrollPrev}>
          &#8249;
        </button>

        <div className="horizontal-scroll" ref={scrollRef}>
          {schedule2026.map((slot) => (
            <div className="scroll-item" key={slot.timeId}>
              <SlotCard slot={slot} />
            </div>
          ))}
        </div>

        <button className="arrow-btn right" onClick={scrollNext}>
          &#8250;
        </button>

      </div>
    </div>
  );
}
