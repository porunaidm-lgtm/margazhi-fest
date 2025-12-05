import React from "react";
import { schedule2026 } from "../data/schedule-2026";
import SlotCard from "../components/SlotCard/SlotCard";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-wrapper">
      <div className="grid-container">
        {schedule2026.map((slot) => (
          <SlotCard key={slot.timeId} slot={slot} />
        ))}
      </div>
    </div>
  );
}
