import React from 'react'
import C from '../assets/colour';
function LodingPanel({step}) {
  const steps = [
    "Analyzing symptoms…",
    "Identifying department…",
    "Checking available doctors…",
  ];
  return (
    <div style={{ textAlign: "center", padding: "48px 32px" }}>
      {/* Spinner with pulse ring */}
      <div style={{ position: "relative", width: 72, height: 72, margin: "0 auto 32px" }}>
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%",
          border: `3px solid ${C.teal}`,
          animation: "pulse-ring 1.4s ease-out infinite",
        }} />
        <div style={{
          width: 72, height: 72, borderRadius: "50%",
          border: `4px solid #e8f5f2`,
          borderTopColor: C.teal,
          animation: "spin 1s linear infinite",
        }} />
      </div>

      <div style={{
        fontFamily: "'DM Serif Display', serif",
        fontSize: 22, color: C.navy, marginBottom: 32,
      }}>
        Processing your information
      </div>

      {/* Steps */}
      <div style={{ maxWidth: 320, margin: "0 auto", display: "flex", flexDirection: "column", gap: 14 }}>
        {steps.map((s, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <div key={s} style={{ textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: done ? C.teal : active ? C.red : "#e0e0e0",
                  color: "#fff", fontSize: 11, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0, transition: "background .3s",
                }}>
                  {done ? "✓" : i + 1}
                </div>
                <span style={{
                  fontSize: 14, fontWeight: active ? 600 : 400,
                  color: done ? C.teal : active ? C.navy : "#aaa",
                  transition: "color .3s",
                }}>{s}</span>
              </div>
              {/* progress bar */}
              <div style={{ marginLeft: 32, height: 3, background: "#f0f0f0", borderRadius: 3 }}>
                {(done || active) && (
                  <div style={{
                    height: "100%", background: done ? C.teal : C.red,
                    borderRadius: 3,
                    animation: done ? "none" : "barFill 1.2s ease forwards",
                    width: done ? "100%" : undefined,
                  }} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default LodingPanel
