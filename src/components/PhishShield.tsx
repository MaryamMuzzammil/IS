import { useState } from "react";
import { Search, Loader2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShieldIcon } from "./ShieldIcon";
import { FeatureCard } from "./FeatureCard";
import { ResultBanner } from "./ResultBanner";
import { analyzeURL, AnalysisResult } from "@/lib/phishDetector";
import { useToast } from "@/hooks/use-toast";

export const PhishShield = () => {
  const [url, setUrl] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter a website URL to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsScanning(true);
    setResult(null);

    // Simulate scanning delay for effect
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const analysisResult = analyzeURL(url);
    setResult(analysisResult);
    setIsScanning(false);

    if (analysisResult.status === "phishing") {
      toast({
        title: "⚠️ Threat Detected",
        description: "This URL shows signs of phishing activity.",
        variant: "destructive",
      });
    } else if (analysisResult.status === "safe") {
      toast({
        title: "✅ Analysis Complete",
        description: "No immediate threats detected.",
      });
    }
  };

  const getShieldStatus = () => {
    if (isScanning) return "scanning";
    if (!result) return "idle";
    return result.status === "safe" ? "safe" : "danger";
  };

  return (
    <div className="min-h-screen cyber-grid relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container max-w-3xl mx-auto px-4 py-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <ShieldIcon status={getShieldStatus()} className="animate-float" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent">
            PhishShield
          </h1>
          <p className="text-muted-foreground text-lg">
            Intelligent Fake Website Detection System
          </p>
        </div>

        {/* Input Section */}
        <div className="glass rounded-2xl p-6 mb-8">
          <label className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-3">
            <LinkIcon className="w-4 h-4" />
            Enter Website URL
          </label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
                className="h-12 bg-background/50 border-border/50 font-mono text-sm focus:border-primary focus:ring-primary/20"
                onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
              />
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={isScanning}
              className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold glow-primary transition-all duration-300 hover:scale-105"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Scanning
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Analyze
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Scanning Animation */}
        {isScanning && (
          <div className="glass rounded-2xl p-8 mb-8 relative overflow-hidden">
            <div className="scan-line absolute inset-0" />
            <div className="text-center">
              <div className="inline-flex items-center gap-3 text-primary animate-pulse">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span className="font-mono text-lg">Analyzing URL...</span>
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                Checking for phishing indicators
              </p>
            </div>
          </div>
        )}

        {/* Results */}
        {result && !isScanning && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Result Banner */}
            <ResultBanner status={result.status} method={result.method} />

            {/* Features Grid */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-primary" />
                Extracted Features
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <FeatureCard
                  label="URL Length"
                  value={`${result.features.urlLength} chars`}
                  status={
                    result.features.urlLength > 100
                      ? "danger"
                      : result.features.urlLength > 75
                      ? "warning"
                      : "safe"
                  }
                />
                <FeatureCard
                  label="HTTPS Protocol"
                  value={result.features.hasHttps ? "Yes" : "No"}
                  status={result.features.hasHttps ? "safe" : "danger"}
                />
                <FeatureCard
                  label="IP Address in URL"
                  value={result.features.hasIP ? "Detected" : "None"}
                  status={result.features.hasIP ? "danger" : "safe"}
                />
                <FeatureCard
                  label="Suspicious Keywords"
                  value={
                    result.features.hasSuspiciousWords
                      ? `${result.features.suspiciousWordsFound.length} found`
                      : "None"
                  }
                  status={result.features.hasSuspiciousWords ? "warning" : "safe"}
                />
              </div>

              {result.features.suspiciousWordsFound.length > 0 && (
                <div className="mt-4 p-3 bg-warning/10 rounded-lg border border-warning/30">
                  <p className="text-sm text-warning font-medium mb-1">
                    Suspicious keywords detected:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.features.suspiciousWordsFound.map((word) => (
                      <span
                        key={word}
                        className="px-2 py-1 bg-warning/20 text-warning text-xs font-mono rounded"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Risk Score */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-muted-foreground flex items-center gap-2">
                  🔥 Risk Score
                </span>
                <span className={`font-mono font-bold text-xl ${
                  result.riskScore >= 50 ? "text-destructive" : 
                  result.riskScore >= 25 ? "text-warning" : "text-success"
                }`}>
                  {result.riskScore}%
                </span>
              </div>
              <div className="h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 rounded-full ${
                    result.status === "safe"
                      ? "bg-success"
                      : result.status === "suspicious"
                      ? "bg-warning"
                      : "bg-destructive"
                  }`}
                  style={{ width: `${Math.max(result.riskScore, 5)}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2 font-mono">
                Detection Method: {result.method}
              </p>
            </div>

            {/* Detection Reasons */}
            {result.reasons.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  ❗ Detection Reasons
                </h3>
                <ul className="space-y-2">
                  {result.reasons.map((reason, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-muted-foreground"
                    >
                      <span className="text-destructive mt-0.5">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground text-sm">
          <p>
            PhishShield uses rule-based heuristics and ML-inspired scoring to
            detect potential phishing websites.
          </p>
        </div>
      </div>
    </div>
  );
};
