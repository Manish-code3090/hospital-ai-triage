import React from "react";
import SymptomInput from "../components/SymptomInput";
import LodingPanel from "../components/LodingPanel";
import ResultPanel from "../components/ResultPanel";
import C from "../assets/colour";
import { useState, useEffect } from "react";
function Home() {
  const [phase, setPhase] = useState("form"); // form | loading | result
  const [loadStep, setLoadStep] = useState(0);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (phase !== "loading") return;
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const call = async () => {
      let step = 0;
      while (step < 3) {
        setLoadStep(step++);
        if (step == 2) {
          const responce = await fetch('http://localhost:8000/api/aiExtraction',{
            method : "POST",
              headers: {
    "Content-Type": "application/json" 
  },
            body : JSON.stringify(formData)
          })
          console.log(responce);
          
          // const data = await responce.json()
          // console.log(data);
          
        }
        await delay(1000);
      }

      setResult(analyzeSymptoms(formData));
      setPhase("result");
    };
    call();
  }, [phase]);

  const handleSubmit = (data) => {
    setFormData(data);
    setLoadStep(0);
    setPhase("loading");
  };

  const handleReset = () => {
    setPhase("form");
    setResult(null);
    setFormData(null);
    setLoadStep(0);
  };

  function analyzeSymptoms(form) {
    const p = form.problem.toLowerCase();
    if (p.includes("chest"))
      return {
        department: "Cardiology",
        urgency: "High",
        explanation:
          "Chest pain may indicate a cardiac event requiring immediate evaluation. Our cardiologists are available for prompt assessment.",
        doctors: [
          {
            name: "Dr. Sarah Okafor",
            dept: "Cardiology",
            room: "3B-201",
            time: "Available Now",
          },
          {
            name: "Dr. Marcus Chen",
            dept: "Cardiology",
            room: "3B-205",
            time: "11:30 AM",
          },
        ],
      };
    if (p.includes("head"))
      return {
        department: "Neurology",
        urgency: "Medium",
        explanation:
          "Persistent headache may have neurological causes. A neurologist will evaluate for migraines, tension headache, or other conditions.",
        doctors: [
          {
            name: "Dr. Priya Mehta",
            dept: "Neurology",
            room: "5A-110",
            time: "Available Now",
          },
          {
            name: "Dr. James Adler",
            dept: "Neurology",
            room: "5A-118",
            time: "2:00 PM",
          },
        ],
      };
    if (p.includes("skin"))
      return {
        department: "Dermatology",
        urgency: "Low",
        explanation:
          "Skin symptoms will be assessed for dermatitis, infections, or other dermatological conditions.",
        doctors: [
          {
            name: "Dr. Aisha Patel",
            dept: "Dermatology",
            room: "2C-308",
            time: "10:15 AM",
          },
        ],
      };
    if (p.includes("eye"))
      return {
        department: "Ophthalmology",
        urgency: "Medium",
        explanation:
          "Eye pain requires careful ophthalmologic evaluation to rule out infection, glaucoma, or trauma.",
        doctors: [
          {
            name: "Dr. Kwame Asante",
            dept: "Ophthalmology",
            room: "4A-215",
            time: "Available Now",
          },
        ],
      };
    if (p.includes("fever"))
      return {
        department: "Internal Medicine",
        urgency: "Medium",
        explanation:
          "Fever may indicate infection or inflammatory condition. An internist will conduct a thorough evaluation.",
        doctors: [
          {
            name: "Dr. Lin Wei",
            dept: "Internal Medicine",
            room: "1B-104",
            time: "Available Now",
          },
          {
            name: "Dr. Emma Rossi",
            dept: "Internal Medicine",
            room: "1B-108",
            time: "12:00 PM",
          },
        ],
      };
    return {
      department: "General Practice",
      urgency: "Low",
      explanation:
        "Based on your description, a General Practitioner will conduct an initial assessment and refer you to the appropriate specialist if needed.",
      doctors: [
        {
          name: "Dr. Thomas Nkosi",
          dept: "General Practice",
          room: "1A-012",
          time: "Available Now",
        },
        {
          name: "Dr. Clara Solís",
          dept: "General Practice",
          room: "1A-018",
          time: "10:45 AM",
        },
      ],
    };
  }

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          background: C.blush,
        }}
      >
        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "36px 16px 48px",
          }}
        >
          <div style={{ width: "100%", maxWidth: 680 }}>
            {/* Intro badge */}
            {phase === "form" && (
              <div
                className="fade-up"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#fff",
                  border: `1px solid ${C.teal}`,
                  borderRadius: 999,
                  padding: "6px 16px",
                  fontSize: 12,
                  color: C.teal,
                  fontWeight: 600,
                  marginBottom: 20,
                  letterSpacing: ".05em",
                }}
              >
                <span>●</span> AI SYMPTOM ASSESSMENT READY
              </div>
            )}

            {/* Card */}
            <div
              style={{
                background: "#fff",
                borderRadius: 20,
                boxShadow: "0 8px 40px rgba(1,0,76,.1)",
                overflow: "hidden",
                border: `1px solid rgba(209,20,62,.12)`,
              }}
            >
              {/* Card header */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${C.blush} 0%, #fff 100%)`,
                  padding: "24px 28px 20px",
                  borderBottom: `1px solid #f0e8f0`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: 24,
                    color: C.navy,
                  }}
                >
                  {phase === "form" && "How can we help you today?"}
                  {phase === "loading" && "Analyzing your information"}
                  {phase === "result" && "Your Assessment Results"}
                </div>
                <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>
                  {phase === "form" &&
                    "Describe your symptoms and we'll find the right specialist for you."}
                  {phase === "loading" &&
                    "Our AI is reviewing your symptoms to recommend the best department."}
                  {phase === "result" &&
                    "Based on your symptoms, here's our recommendation."}
                </p>
              </div>

              {/* Card body */}
              <div style={{ padding: "24px 28px" }}>
                {phase === "form" && <SymptomInput onSubmit={handleSubmit} />}
                {phase === "loading" && <LodingPanel step={loadStep} />}
                {phase === "result" && (
                  <ResultPanel result={result} onReset={handleReset} />
                )}
              </div>
            </div>

            {/* Trust strip */}
            {phase === "form" && (
              <div
                className="fade-up-2"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 28,
                  marginTop: 24,
                  flexWrap: "wrap",
                }}
              >
                {[
                  "🔒 Secure & Private",
                  "⚡ Instant Results",
                  "🏥 Verified Specialists",
                ].map((t) => (
                  <div
                    key={t}
                    style={{
                      fontSize: 12,
                      color: "#999",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}

export default Home;
