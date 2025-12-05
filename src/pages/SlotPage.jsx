import React from "react";
import { useParams, Link } from "react-router-dom";
import { schedule2026 } from "../data/schedule-2026";
import { useT } from "../i18n";
import "./SlotPage.css";

export default function SlotPage() {
  const { timeId } = useParams();
  const { t, lang } = useT();

  const slot = schedule2026.find((s) => s.timeId === timeId);

  if (!slot) {
    return (
      <div className="slotpage-notfound">
        <h2>{t({ ta: "நிகழ்ச்சி கிடைக்கவில்லை", en: "Slot not found" })}</h2>
        <Link to="/" className="btn-back">
          {t({ ta: "பின் செல்க", en: "Back" })}
        </Link>
      </div>
    );
  }

  return (
    <div className="slotpage-container">
      <div className="slotpage-inner">

        {/* Back Button */}
        <Link to="/" className="btn-back">
          {t({ ta: "பின் செல்க", en: "Back" })}
        </Link>

        {/* Time */}
        <h1 className="slot-title">{t(slot.time)}</h1>

        {slot.performers.map((p, idx) => (
          <div className="performer-block" key={idx}>

            {/* Solo / Group Tag inside card */}
            <div className="solo-tag">
              {slot.note === "SOLO"
                ? t({ ta: "தனி", en: "Solo" })
                : t({ ta: "குழு", en: "Group" })}
            </div>

            {/* Left Photo */}
            <div className="performer-left">
              <img src={p.image} alt={t(p.name)} />
            </div>

            {/* Right Content */}
            <div className="performer-right">

              {/* Prefix above name */}
              {p.prefix && (
                <div className="prefix-small">{t(p.prefix)}</div>
              )}

              {/* Performer Name */}
              <h2 className="name">{t(p.name)}</h2>

              {/* Award below name */}
              {p.award && (
                <div className="award-line">{t(p.award)}</div>
              )}

              {/* Guru Line — with correct Tamil/English structure */}
              {p.guru && (
                <p className="guru">
                  {lang === "ta"
                    ? `திருமிகு ${t(p.guru)} அவர்களின் சீடர்`
                    : `Disciple of Smt. ${t(p.guru)}`}
                </p>
              )}

              {/* Academy */}
              {p.academy && (
                <p className="academy">{t(p.academy)}</p>
              )}

              {/* Bio */}
              {p.bio && (
                <p className="bio">{t(p.bio)}</p>
              )}

              {/* Gallery */}
              {p.groupImages?.length > 0 && (
                <div className="gallery">
                  <h3>{t({ ta: "படங்கள்", en: "Gallery" })}</h3>
                  <div className="gallery-row">
                    {p.groupImages.map((g, j) => (
                      <img key={j} src={g} alt="" />
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
