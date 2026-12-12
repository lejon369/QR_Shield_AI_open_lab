
function ScanResult({ result }) {

  if (!result) return null;

  const scan = result.scan;

  const statusColor = {
    SAFE: "green",
    SUSPICIOUS: "orange",
    MALICIOUS: "red",
    UNKNOWN: "gray"
  };

  return (
    <div className="result-card">

      <h2>Security Analysis</h2>

      <h3 style={{
        color: statusColor[scan.riskLevel]
      }}>
        {scan.riskLevel}
      </h3>

      <h1>{scan.riskScore}/100</h1>

      <p><strong>QR Content:</strong></p>
      <p>{scan.content}</p>

      <h3>Detected Indicators</h3>

      {scan.indicators.map((item, index) => (
        <p key={index}>• {item}</p>
      ))}

      <h3>Gemini AI Explanation</h3>

      <p>{scan.aiExplanation}</p>

    </div>
  );
}

export default ScanResult;
