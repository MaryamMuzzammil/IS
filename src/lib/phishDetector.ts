export interface URLFeatures {
  urlLength: number;
  hasHttps: boolean;
  hasIP: boolean;
  hasSuspiciousWords: boolean;
  suspiciousWordsFound: string[];
}

export interface AnalysisResult {
  features: URLFeatures;
  status: "safe" | "phishing" | "suspicious";
  confidence: number;
  riskScore: number;
  reasons: string[];
  method: string;
}

const SUSPICIOUS_WORDS = [
  "login",
  "verify",
  "update",
  "bank",
  "secure",
  "account",
  "confirm",
  "password",
  "signin",
  "authenticate",
  "paypal",
  "ebay",
  "amazon",
  "microsoft",
  "apple",
  "google",
  "facebook",
  "netflix",
];

export function extractFeatures(url: string): URLFeatures {
  const lowerUrl = url.toLowerCase();
  
  // Check for IP address pattern
  const ipPattern = /\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/;
  const hasIP = ipPattern.test(url);
  
  // Check for HTTPS
  const hasHttps = lowerUrl.startsWith("https://") || lowerUrl.startsWith("https");
  
  // Check for suspicious words
  const suspiciousWordsFound = SUSPICIOUS_WORDS.filter(word => 
    lowerUrl.includes(word)
  );
  
  return {
    urlLength: url.length,
    hasHttps,
    hasIP,
    hasSuspiciousWords: suspiciousWordsFound.length > 0,
    suspiciousWordsFound,
  };
}

export function analyzeURL(url: string): AnalysisResult {
  const features = extractFeatures(url);
  
  let riskScore = 0;
  let method = "";
  const reasons: string[] = [];
  
  // Risk scoring with reasons (matching Streamlit logic)
  if (!features.hasHttps) {
    riskScore += 25;
    reasons.push("Website is not using HTTPS");
  }
  
  if (features.hasIP) {
    riskScore += 30;
    reasons.push("IP address used instead of domain name");
  }
  
  if (features.hasSuspiciousWords) {
    riskScore += 25;
    reasons.push("Suspicious keywords found in URL");
  }
  
  if (features.urlLength > 75) {
    riskScore += 20;
    reasons.push("URL length is unusually long");
  }
  
  // Cap at 100
  riskScore = Math.min(riskScore, 100);
  
  // Determine status and method
  if (riskScore >= 50) {
    method = "Risk threshold exceeded (≥50%)";
  } else if (riskScore > 0) {
    method = "Some risk indicators present";
  } else {
    method = "All checks passed";
  }
  
  let status: "safe" | "phishing" | "suspicious";
  if (riskScore >= 50) {
    status = "phishing";
  } else if (riskScore >= 25) {
    status = "suspicious";
  } else {
    status = "safe";
  }
  
  return {
    features,
    status,
    confidence: riskScore,
    riskScore,
    reasons,
    method,
  };
}
