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

        <h1 className="slot-title">{t(slot.time)}</h1>

        {slot.performers.map((p, idx) => (
          <div className="performer-block" key={idx}>

            {/* Tag */}
            <div className="solo-tag">
              {slot.note === "SOLO"
                ? t({ ta: "தனி", en: "Solo" })
                : t({ ta: "குழு", en: "Group" })}
            </div>

            {/* LEFT PHOTO — SOLO = Performer, GROUP = Guru/Team Leader */}
            <div className="performer-left">
              <img src={p.image} alt={t(p.name)} />
            </div>

            {/* RIGHT SIDE */}
            <div className="performer-right">

              {p.prefix && <div className="prefix-small">{t(p.prefix)}</div>}

              {p.award && <div className="award-line">{t(p.award)}</div>}

              <h2 className="name">{t(p.name)}</h2>

              {/* Guru Text */}
              {p.guru && (
                <p className="guru">
                  {lang === "ta"
                    ? `திருமிகு ${t(p.guru)} அவர்களின் சீடர்`
                    : `Disciple of ${t(p.guru)}`}
                </p>
              )}

              {/* Guru Image — SOLO only */}
              {slot.note === "SOLO" && p.guruImage && (
                <div className="guru-photo-wrapper">
                  <img className="guru-photo" src={p.guruImage} alt="guru" />
                  <div className="guru-photo-label">
                    {t({ ta: "ஆசிரியர்", en: "Guru" })}
                  </div>
                </div>
              )}

              {p.academy && <p className="academy">{t(p.academy)}</p>}

              {p.bio && <p className="bio">{t(p.bio)}</p>}

              {/* GROUP MEMBERS */}
              {p.groupMembers?.length > 0 && (
                <div className="gallery">
                  <h3>{t({ ta: "குழு உறுப்பினர்கள்", en: "Group Members" })}</h3>

                  <div className="gallery-row">
                    {p.groupMembers.map((m, j) => (
                      <div className="gallery-item" key={j}>
                        <img src={m.image} alt={t(m.name)} />
                        <div className="member-name">{t(m.name)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        ))}

        <Link to="/" className="btn-back">
          {t({ ta: "பின் செல்க", en: "Back" })}
        </Link>

      </div>
    </div>
  );
}
