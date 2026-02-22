import React from 'react'
import C from '../assets/colour';
function DoctorCard({ name, dept, room, time }) {
  return (
    <div className="doctor-card" style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: "#fff",
      borderRadius: 12,
      padding: "14px 18px",
      borderLeft: `4px solid ${C.teal}`,
      boxShadow: "0 2px 12px rgba(1,0,76,.07)",
      transition: "transform .2s, box-shadow .2s",
      cursor: "default",
    }}>
      {/* Avatar */}
      <div style={{
        width: 46, height: 46, borderRadius: "50%",
        background: `linear-gradient(135deg, ${C.teal}, #01a68c)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", fontSize: 18, fontWeight: 700, flexShrink: 0,
      }}>
        {name.split(" ").map(w => w[0]).join("").slice(0,2)}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: C.navy }}>{name}</div>
        <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>{dept}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: C.teal }}>Room {room}</div>
        <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>🕐 {time}</div>
      </div>
    </div>
  );
}

export default DoctorCard
