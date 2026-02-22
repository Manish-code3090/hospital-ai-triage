import React from 'react'
import C from '../assets/colour';
import { useState, useEffect } from 'react';

function SymptomInput({onSubmit}) {
    const CHIPS = ["Fever", "Chest Pain", "Headache", "Skin Problem", "Eye Pain", "Shortness of Breath", "Nausea", "Back Pain"];
     const [form, setForm] = useState({ age: "", gender: "", problem: "", duration: "", conditions: "" });
    
      const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
    
      const addChip = text => setForm(f => ({
        ...f,
        problem: f.problem ? `${f.problem}, ${text}` : text,
      }));
    
      const handleSubmit = e => {
        e.preventDefault();
        if (!form.problem.trim()) return;
        onSubmit(form);
      };
      const inputStyle = {
  width: "100%", border: `1.5px solid #e0d8e0`,
  borderRadius: 8, padding: "10px 14px",
  fontSize: 15, color: C.navy, background: "#fff",
};

function SymptomChips({ onSelect }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
      {CHIPS.map(chip => (
        <button key={chip} className="chip" onClick={() => onSelect(chip)}>
          {chip}
        </button>
      ))}
    </div>
  );
}
   return (
  <>
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.teal, letterSpacing: ".1em", marginBottom: 10 }}>
          QUICK SYMPTOM SELECT
        </div>
        <SymptomChips onSelect={addChip} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>Age</label>
          <input type="number" min="0" max="120" placeholder="e.g. 34"
            style={inputStyle} value={form.age} onChange={set("age")} />
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>Gender</label>
          <select style={inputStyle} value={form.gender} onChange={set("gender")}>
            <option value="">Select…</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </select>
        </div>
      </div>

      <div>
        <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>
          Describe Your Symptoms <span style={{ color: C.red }}>*</span>
        </label>
        <textarea rows={4}
          placeholder="Describe your symptoms. Example: chest pain, headache, skin rash."
          style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
          value={form.problem} onChange={set("problem")} required />
      </div>

      <div>
        <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>Duration of Symptoms</label>
        <select style={inputStyle} value={form.duration} onChange={set("duration")}>
          <option value="">Select duration…</option>
          <option>Less than 24 hours</option>
          <option>1–3 days</option>
          <option>4–7 days</option>
          <option>1–2 weeks</option>
          <option>More than 2 weeks</option>
        </select>
      </div>

      <div>
        <label style={{ fontSize: 12, fontWeight: 600, color: "#555", display: "block", marginBottom: 6 }}>Existing Conditions <span style={{ opacity: .5 }}>(optional)</span></label>
        <input type="text" placeholder="e.g. Diabetes, Hypertension, Asthma"
          style={inputStyle} value={form.conditions} onChange={set("conditions")} />
      </div>

      <button type="submit" className="primary" style={{ alignSelf: "stretch", marginTop: 4 }}>
        Find the Right Doctor →
      </button>
    </form>
  </>
  );
}

export default SymptomInput
