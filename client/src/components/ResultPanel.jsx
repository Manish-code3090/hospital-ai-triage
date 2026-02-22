import React from 'react'
import C from '../assets/colour';
import UrgencyBadge from './UrgencyBadge.jsx';
import DoctorCard from './DoctorCard.jsx';
function ResultPanel({result, onReset}) {
   return (
    <div className="fade-up" style={{ padding: "8px 0" }}>
      {/* Department header */}
      <div style={{
        background: `linear-gradient(135deg, ${C.navy} 0%, #050078 100%)`,
        borderRadius: 14,
        padding: "24px 28px",
        marginBottom: 20,
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* decorative circle */}
        <div style={{
          position: "absolute", right: -30, top: -30,
          width: 120, height: 120, borderRadius: "50%",
          background: "rgba(255,255,255,.05)",
        }} />
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".1em", opacity: .65, marginBottom: 6 }}>
          RECOMMENDED DEPARTMENT
        </div>
        <div style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 28, fontWeight: 400, marginBottom: 12,
        }}>
          {result.department}
        </div>
        <UrgencyBadge level={result.urgency} />
      </div>

      {/* Explanation */}
      <div className="fade-up-2" style={{
        background: "#fff", borderRadius: 14,
        padding: "18px 22px", marginBottom: 20,
        borderLeft: `4px solid ${C.red}`,
        boxShadow: "0 2px 12px rgba(1,0,76,.06)",
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.red, letterSpacing: ".1em", marginBottom: 8 }}>
          CLINICAL NOTE
        </div>
        <p style={{ fontSize: 14, color: "#444", lineHeight: 1.65 }}>{result.explanation}</p>
      </div>

      {/* Doctors */}
      <div className="fade-up-3">
        <div style={{
          fontSize: 12, fontWeight: 700, color: C.navy,
          letterSpacing: ".08em", marginBottom: 12,
        }}>
          AVAILABLE SPECIALISTS
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {result.doctors.map((d, i) => (
            <DoctorCard key={i} {...d} />
          ))}
        </div>
      </div>

      {/* Reset */}
      <div style={{ textAlign: "center", marginTop: 28 }}>
        <button className="primary" onClick={onReset} style={{ fontSize: 14, padding: "10px 28px" }}>
          ← Start New Assessment
        </button>
      </div>
    </div>
  );
}

export default ResultPanel
