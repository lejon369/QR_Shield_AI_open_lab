


import { useCallback, useState } from "react";
import { Radio, ShieldCheck, Sun, WandSparkles, ScanLine } from "lucide-react";
import QRScanner from "../component/QRScanner";
import ScanResult from "../component/ScanResult";
import { analyzeQR } from "../services/api";

function Home() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [destination, setDestination] = useState("");

  const handleScan = useCallback(async (content) => {
    setLoading(true);
    setError("");
    setResult(null);
    setDestination(content);
    try {
      const data = await analyzeQR(content);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || "Analysis failed. Check backend connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  const analyzeDestination = () => {
    if (destination) handleScan(destination);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={20} strokeWidth={2.2} /></div>
          <div>
            <div className="brand-title">ভাই ভাই কিউআর স্ক্যান</div>
            <div className="brand-subtitle">আর নয় সিকিউরিটি নিয়ে চিন্তা </div>
          </div>
          <div className="model-pill"><WandSparkles size={12} /> </div>
        </div>
        <div className="header-actions">
          <div className="scan-count"><span></span>{result ? "1 Scan Analyzed" : "0 Scans Analyzed"}</div>
          <button className="icon-button" aria-label="Toggle theme"><Sun size={16} /></button>
        </div>
      </header>

      <main className="dashboard">
        <section className="main-column">
          <div className="panel scanner-panel">
            <div className="scanner-heading">
              <div>
                <div className="eyebrow"><ScanLine size={14} /> ZERO-CLICK CLIENT-SIDE DECODING</div>
                <h1>Scan or Test a QR Code</h1>
              </div>
              <QRScanner onScan={handleScan} compact />
            </div>
            <QRScanner onScan={handleScan} />

            <div className="demo-section">
              <div className="section-label"><WandSparkles size={14} /> ONE-CLICK HACKATHON DEMO PRESETS</div>
              <div className="demo-grid">
                <button className="demo-card" onClick={() => setDestination("https://example.com")}>
                  <span className="demo-dot safe"></span>
                  <span><strong>Test Safe Menu QR</strong><small>https://example.com</small></span>
                </button>
                <button className="demo-card" onClick={() => setDestination("https://bkash-cashback-offer2825.xyz")}>
                  <span className="demo-dot danger"></span>
                  <span><strong>Test Fake bKash Phishing QR</strong><small>https://bkash-cashback-offer2825.xyz</small></span>
                </button>
                <button className="demo-card" onClick={() => setDestination("https://bit.ly")}>
                  <span className="demo-dot warning"></span>
                  <span><strong>Test Suspicious Shortened Link</strong><small>https://bit.ly</small></span>
                </button>
              </div>
            </div>
          </div>

          <div className="panel destination-panel">
            <div className="section-label"><Radio size={14} /> EXTRACTED QR DESTINATION PREVIEW</div>
            <div className="destination-row">
              <input value={destination} onChange={(event) => setDestination(event.target.value)} placeholder="Decoded URL or payload appears here: safely BEFORE visiting" />
              <button className="analyze-button" onClick={analyzeDestination} disabled={!destination || loading}>
                <WandSparkles size={14} /> {loading ? "Analyzing..." : "Analyze with Gemini AI"}
              </button>
            </div>
          </div>

          {error && <div className="error">{error}</div>}

          <div className="panel result-panel">
            {loading ? (
              <div className="empty-state"><div className="loading-ring"></div><h2>Analyzing QR Payload</h2><p>Gemini is evaluating the destination.</p></div>
            ) : result ? (
              <ScanResult result={result} />
            ) : (
              <div className="empty-state">
                <ShieldCheck size={24} />
                <h2>Ready to Inspect QR Payloads</h2>
                <p>Upload a QR image, scan with your webcam, or click one of the 3<br />demo buttons above to run an instant AI threat report in English &amp; Bengali.</p>
              </div>
            )}
          </div>
        </section>

        <aside className="side-column">
          <div className="panel radar-panel">
            <div className="radar-header">
              <div className="radar-title"><span className="radar-icon"><Radio size={15} /></span><div><strong>Live Community Threat Radar</strong><small>Latest 10 scans persisted in MongoDB</small></div></div>
              <span className="radar-status">↗</span>
            </div>
            <div className="auth-warning">Authentication required. Please log in.</div>
            <div className="radar-empty">
              <strong>No scans logged yet</strong>
              <span>Run any demo preset or upload a QR image to populate<br />the live radar.</span>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default Home;

