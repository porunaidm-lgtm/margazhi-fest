import React from "react";
import { Link } from "react-router-dom";
import { useT } from "../../i18n";
import "./SlotCard.css";

export default function SlotCard({ slot }) {
  const { t } = useT();
  const p = slot.performers[0];

  return (
    <article className="slot-card neo-hover">

      {/* BOTTOM ROW — Time ONLY */}
      <div className="slot-bottom-row">
        <div className="slot-time">{t(slot.time)}</div>
      </div>

      {/* CONTENT AREA */}
      <div className="slot-content">

        {/* IMAGE */}
        <div className="slot-card-img">
          <img src={p.image} alt={t(p.name)} />
        </div>

        {/* BODY */}
        <div className="slot-card-body">

          {/* Performer Meta Center */}
          <div className="performer-meta">
            {p.prefix && <div className="performer-prefix">{t(p.prefix)}</div>}
            {p.award && <div className="performer-award">{t(p.award)}</div>}
            <div className="performer-name">{t(p.name)}</div>
          </div>

          {/* BUTTON → Shows Solo/Group */}
          <div className="slot-actions">
            <Link to={`/slot/${slot.timeId}`} className="btn-view">
              {slot.note === "SOLO"
                ? t({ ta: "தனி நிகழ்ச்சி", en: "Solo Performance" })
                : t({ ta: "குழு நிகழ்ச்சி", en: "Group Performance" })}
            </Link>
          </div>

        </div>
      </div>

    </article>
  );
}
