import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { Camera, UploadCloud } from "lucide-react";

function QRScanner({ onScan, compact = false }) {
  const [cameraOpen, setCameraOpen] = useState(false);
  const scannerRef = useRef(null);

  useEffect(() => {
    if (!cameraOpen) return;
    const scanner = new Html5Qrcode("qr-reader");
    scannerRef.current = scanner;
    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: { width: 230, height: 230 } },
      (decodedText) => {
        scanner.stop().catch(() => {});
        setCameraOpen(false);
        onScan(decodedText);
      },
      () => {}
    ).catch(() => setCameraOpen(false));
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
        scannerRef.current = null;
      }
    };
  }, [cameraOpen, onScan]);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const scanner = new Html5Qrcode("qr-file-reader");
    try {
      onScan(await scanner.scanFile(file, true));
    } catch {
      // Keep the interface stable when no QR code is detected.
    }
  };

  if (compact) {
    return (
      <button className="camera-button" onClick={() => setCameraOpen(true)} type="button">
        <Camera size={16} /> Live Webcam Scanner
      </button>
    );
  }

  return (
    <>
      <label className="drop-zone">
        <UploadCloud size={25} strokeWidth={1.7} />
        <span><strong>Drop a QR code image here, or <em>browse files</em></strong><small><span className="database-icon">▧</span> Supports PNG, JPG, WEBP — decoded 100% locally on your device via JSQR</small></span>
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFile} />
      </label>
      <div id="qr-file-reader" hidden></div>
      {cameraOpen && (
        <div className="camera-modal" role="dialog" aria-modal="true">
          <div className="camera-box">
            <button className="camera-close" onClick={() => setCameraOpen(false)} type="button">Close</button>
            <div id="qr-reader"></div>
          </div>
        </div>
      )}
    </>
  );
}

export default QRScanner;
