import { useState } from "react";
import { Sparkles } from "lucide-react";

const AIDebugger = () => {
  const [code, setCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState("");
  const handleAnalyze = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setAnalysisResult("");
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
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="min-h-[250px] w-full resize-y rounded-lg bg-[#17232d] p-3 font-mono text-sm text-green-300 outline-none focus:ring-1 focus:ring-bp-slate"
            placeholder="Paste your code here..."
          />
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

        {/* Analyze button */}
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-bp-navy p-3 font-semibold text-white hover:bg-bp-slate"
        >
          <Sparkles size={18} />
          Analyze with AI
        </button>
      </form>

      <hr className="text-gray-200" />

      {/* Results */}
      <h2 className="text-lg font-semibold">4. AI Analysis Results</h2>

      <div className="w-full rounded-lg bg-bp-navy p-5 text-white">
        <p className="text-sm text-gray-300">
          Your AI analysis will appear here.
        </p>
      </div>
    </div>
  );
};

export default AIDebugger;
