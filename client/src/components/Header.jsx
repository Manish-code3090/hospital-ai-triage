import React from 'react'
import C from '../assets/colour.js'
function Header() {
   return (
    <header style={{
      background: C.navy,
      height: 70,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      boxShadow: "0 4px 24px rgba(1,0,76,.3)",
      position: "relative",
    }}>
      {/* Red accent line */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: C.red }} />

      {/* Left – hospital brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: `linear-gradient(135deg, ${C.red}, #ff4d75)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, color: "#fff",
        }}>
          ✚
        </div>
        <div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "#fff", lineHeight: 1 }}>
            MediCore Hospital
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,.5)", letterSpacing: ".08em", marginTop: 2 }}>
            PATIENT SERVICES CENTER
          </div>
        </div>
      </div>

      {/* Right – system title */}
      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,.9)", fontWeight: 600 }}>
          AI Patient Assistance System
        </div>
        <div style={{ fontSize: 10, color: C.red, letterSpacing: ".07em", marginTop: 2 }}>
          ● ONLINE
        </div>
      </div>
    </header>
  );
}

export default Header
