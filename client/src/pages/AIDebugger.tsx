import { useState, useRef } from "react";
import { Copy, Sparkles, RotateCcw, LoaderCircle } from "lucide-react";

const AIDebugger = () => {
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null,
  );
  const MAX_CODE_LENGTH = 10000;
  const analysisTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const handleAnalyze = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!code.trim() || !errorMessage.trim()) {
      return;
    }
    if (code.length > MAX_CODE_LENGTH) {
      return;
    }
    setIsAnalyzing(true);
    setAnalysisResult(null);
    simulateAnalysis();
  };
  type AnalysisResult = {
    summary: string;
    rootCause: string;
    problematicCode: string;
    suggestedFix: string;
    correctedCode: string;
  };
  const simulateAnalysis = () => {
    analysisTimer.current = setTimeout(() => {
      setAnalysisResult({
        summary: `Potential issue detected in your ${language} code.`,
        rootCause: "The code may not handle unexpected input correctly.",
        problematicCode: code,
        suggestedFix: `Review the input validation and error handling in your ${language} code.`,
        correctedCode: "// Corrected code will appear here.",
      });
      setIsAnalyzing(false);
      analysisTimer.current = null;
    }, 2000);
  };

  const handleCopyCode = async () => {
    if (!analysisResult) return;
    try {
      await navigator.clipboard.writeText(analysisResult.correctedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log("Failed to copy code:", error);
    }
  };

  const handleReset = () => {
    if (analysisTimer.current) {
      clearTimeout(analysisTimer.current);
      analysisTimer.current = null;
    }
    setCode("");
    setErrorMessage("");
    setAnalysisResult(null);
    setIsAnalyzing(false);
    setCopied(false);
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-bp-navy">AI Debugger</h1>
        <p className="mt-1 text-sm text-bp-slate">
          Analyze errors, identify root causes, and find smarter solutions with
          AI.
        </p>
      </div>

      <hr className="text-gray-200" />
      <form onSubmit={handleAnalyze} className="space-y-6">
        {/* Language selector */}
        <h2 className="text-lg font-semibold">1. Debugging Configuration</h2>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <label
            className="mb-2 block text-sm font-medium text-bp-navy"
            htmlFor="lang"
          >
            Programming Language
          </label>

          <select
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-bp-slate sm:w-64"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            name="lang"
            id="lang"
          >
            <option value="JavaScript">JavaScript</option>
            <option value="TypeScript">TypeScript</option>
            <option value="Java">Java</option>
            <option value="Python">Python</option>
            <option value="C++">C++</option>
            <option value="C#">C#</option>
          </select>
        </div>

        {/* Code input */}
        <h2 className="text-lg font-semibold">2. Submit Your Code</h2>

        <div className="rounded-xl border border-gray-200 bg-bp-navy p-5 text-white">
          <h2 className="mb-3 text-sm font-semibold">Your Code</h2>

          <textarea
            required
            name="code"
            id="code"
            maxLength={MAX_CODE_LENGTH}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="min-h-[250px] w-full resize-y rounded-lg bg-[#17232d] p-3 font-mono text-sm text-green-300 outline-none focus:ring-1 focus:ring-bp-slate"
            placeholder="Paste your code here..."
          />
        </div>
        <div className="mt-2 flex justify-end text-xs text-gray-400">
          {code.length.toLocaleString()}/{MAX_CODE_LENGTH.toLocaleString()}
        </div>

        {/* Error description */}
        <h2 className="text-lg font-semibold">3. Describe the Error</h2>

        <div className="w-full rounded-xl border border-gray-200 bg-white p-5">
          <label className="mb-2 block text-sm text-bp-navy" htmlFor="cError">
            What went wrong?
          </label>

          <textarea
            required
            value={errorMessage}
            onChange={(e) => setErrorMessage(e.target.value)}
            name="cError"
            id="cError"
            rows={4}
            className="w-full resize-y rounded-lg border border-gray-200 p-3 text-sm text-black outline-none focus:border-bp-slate"
            placeholder="Describe the error or unexpected behavior..."
          />
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 p-3 font-semibold text-bp-navy hover:bg-gray-100"
        >
          <RotateCcw size={17} />
          Reset
        </button>
        {/* Analyze button */}
        <button
          disabled={isAnalyzing}
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-bp-navy p-3 font-semibold text-white hover:bg-bp-slate disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isAnalyzing ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={17} />
              Analyze with AI
            </>
          )}
        </button>
      </form>

      <hr className="text-gray-200" />

      {/* Results */}
      <h2 className="text-lg font-semibold">4. AI Analysis Results</h2>

      <div className="w-full rounded-lg bg-bp-navy p-5 text-white">
        {isAnalyzing ? (
          <div className="flex items-center gap-3 text-sm text-gray-400">
            <LoaderCircle size={18} className="animate-spin" />
            AI is analyzing your code. Please wait...
          </div>
        ) : analysisResult ? (
          <div className="space-y-5">
            <div>
              <h3 className="mb-2 font-semibold text-white">Error Summary</h3>
              <p className="text-sm text-gray-300">{analysisResult.summary}</p>
            </div>

            <div>
              <h3 className="mb-2 font-semibold text-white">Root Cause</h3>
              <p className="text-sm text-gray-300">
                {analysisResult.rootCause}
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-white">
                Problematic Code
              </h3>
              <pre className="overflow-x-auto rounded-lg bg-[#17232d] p-4 text-sm text-red-300">
                <code>{analysisResult.problematicCode}</code>
              </pre>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-white">Suggested Fix</h3>
              <p className="text-sm text-gray-300">
                {analysisResult.suggestedFix}
              </p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-white">Corrected Code</h3>
              <button
                type="button"
                onClick={handleCopyCode}
                className="cursor-pointer mb-2 flex items-center gap-2 rounded-md border border-gray-600 px-3 py-1.5 text-xs text-gray-300 hover:bg-bp-plum"
              >
                <Copy size={14} />
                {copied ? "Copied!" : "Copy Code"}
              </button>
              <pre className="overflow-x-auto rounded-lg bg-[#17232d] p-4 text-sm text-green-300">
                <code>{analysisResult.correctedCode}</code>
              </pre>
            </div>
          </div>
        ) : (
          <p className="text-sm text-gray-400">
            Your AI analysis will appear here.
          </p>
        )}
      </div>
    </div>
  );
};

export default AIDebugger;
