import React from 'react'
import C from '../assets/colour';
function UrgencyBadge({level}) {
    const styles = {
    Low:    { background: C.teal,  color: "#fff" },
    Medium: { background: C.red,   color: "#fff" },
    High:   { background: "#6b0020", color: "#fff" },
  };
  return (
    <span style={{
      ...styles[level],
      borderRadius: 999,
      padding: "4px 14px",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: ".06em",
      textTransform: "uppercase",
    }}>
      {level}
    </span>
  );
}

export default UrgencyBadge
