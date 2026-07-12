import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TypingTest } from "./components/TypingTest";
import { Results } from "./components/Results";
import { FrequentMistakes } from "./components/FrequentMistakes";
import { PerformanceHistory } from "./components/PerformanceHistory";
import { Footer } from "./components/Footer";

// LocalStorage Keys
const HISTORY_KEY = "typetrack-wpm-history";
const LATEST_RESULT_KEY = "typetrack-latest-result";

// Default Sample Data matching design
const DEFAULT_HISTORY = [75, 77, 81, 79, 84, 83];
const DEFAULT_MISTAKES = { S: 4, E: 3, ";": 2 };

interface LatestResult {
  wpm: number;
  accuracy: number;
  mistakes: Record<string, number>;
}

function App() {
  const [history, setHistory] = useState<number[]>([]);
  const [latestResult, setLatestResult] = useState<LatestResult | null>(null);
  const [testActiveTrigger, setTestActiveTrigger] = useState(false);

  // Initialize and load data from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem(HISTORY_KEY);
    const savedLatest = localStorage.getItem(LATEST_RESULT_KEY);

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    } else {
      // Prepopulate with default history matching the design screenshot
      setHistory(DEFAULT_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(DEFAULT_HISTORY));
    }

    if (savedLatest) {
      setLatestResult(JSON.parse(savedLatest));
    }
  }, []);

  const handleTestComplete = (wpm: number, accuracy: number, mistakes: Record<string, number>) => {
    const result = { wpm, accuracy, mistakes };
    setLatestResult(result);
    localStorage.setItem(LATEST_RESULT_KEY, JSON.stringify(result));

    // Update performance history with the new WPM run
    const newHistory = [...history, wpm];
    setHistory(newHistory);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));

    // Smooth scroll to the results section once it renders
    setTimeout(() => {
      const resultsSection = document.getElementById("test-results");
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 150);
  };

  const handleTestReset = () => {
    setLatestResult(null);
    localStorage.removeItem(LATEST_RESULT_KEY);
  };

  const triggerStartTest = () => {
    setTestActiveTrigger(true);
    const practiceEl = document.getElementById("practice");
    if (practiceEl) {
      practiceEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Get active mistakes: typed mistakes or fallback sample mistakes if no test has completed
  const activeMistakes = latestResult ? latestResult.mistakes : DEFAULT_MISTAKES;

  return (
    <div className="min-h-screen bg-brand-bg text-white flex flex-col justify-between selection:bg-brand-accent selection:text-white">
      {/* Header */}
      <Header onStartClick={triggerStartTest} />

      {/* Main Content Area */}
      <main className="flex-grow pb-16">
        {/* Hero */}
        <Hero onStartClick={triggerStartTest} />

        {/* Typing Test Section */}
        <TypingTest
          onComplete={handleTestComplete}
          onReset={handleTestReset}
          isActive={testActiveTrigger}
          setIsActive={setTestActiveTrigger}
        />

        {/* Results Section (Conditional) */}
        {latestResult && (
          <div id="test-results">
            <Results wpm={latestResult.wpm} accuracy={latestResult.accuracy} />
          </div>
        )}

        {/* Frequent Mistakes Section */}
        <FrequentMistakes mistakes={activeMistakes} />

        {/* Performance History Section */}
        <PerformanceHistory history={history} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
