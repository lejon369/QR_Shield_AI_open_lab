
export function assessRisk(content) {
  const indicators = [];
  let score = 0;

  let parsedURL;

  try {
    parsedURL = new URL(content);
  } catch {
    return {
      score: 0,
      level: "UNKNOWN",
      indicators: ["Content is not a valid URL"]
    };
  }

  if (!["http:", "https:"].includes(parsedURL.protocol)) {
    return {
      score: 100,
      level: "MALICIOUS",
      indicators: ["Unsupported URL protocol"]
    };
  }

  const hostname = parsedURL.hostname.toLowerCase();

  if (parsedURL.protocol !== "https:") {
    score += 15;
    indicators.push("Website does not use HTTPS");
  }

  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
    score += 25;
    indicators.push("URL uses an IP address");
  }

  if (hostname.includes("xn--")) {
    score += 30;
    indicators.push("Internationalized domain detected");
  }

  const suspiciousWords = [
    "login",
    "verify",
    "password",
    "secure",
    "wallet",
    "payment",
    "account",
    "update"
  ];

  for (const word of suspiciousWords) {
    if (parsedURL.href.toLowerCase().includes(word)) {
      score += 10;
      indicators.push(`Suspicious keyword: ${word}`);
    }
  }

  score = Math.min(score, 100);

  let level = "SAFE";

  if (score >= 70) level = "MALICIOUS";
  else if (score >= 30) level = "SUSPICIOUS";

  return { score, level, indicators };
}
