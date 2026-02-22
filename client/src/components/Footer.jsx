import React from 'react'
import C from '../assets/colour.js'
function Footer() {
    return (
    <footer style={{
      background: C.navy,
      borderTop: `2px solid ${C.red}`,
      padding: "14px 28px",
      textAlign: "center",
    }}>
      <p style={{ fontSize: 11, color: "rgba(255,255,255,.5)", lineHeight: 1.6 }}>
        This system provides guidance only and is <strong style={{ color: "rgba(255,255,255,.7)" }}>not a medical diagnosis</strong>.
        Always consult a qualified healthcare professional for medical advice.
        For emergencies, call <strong style={{ color: C.red }}>112</strong> immediately.
      </p>
    </footer>
  );
}

export default Footer
