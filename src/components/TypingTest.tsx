import React, { useState, useEffect, useRef, useCallback } from "react";

interface TypingTestProps {
  onComplete: (wpm: number, accuracy: number, mistakes: Record<string, number>) => void;
  onReset: () => void;
  isActive: boolean;
  setIsActive: (val: boolean) => void;
}

const TARGET_PARAGRAPH =
  "The quick brown fox jumps over the lazy dog. Programming is the art of algorithm design and the craft of debugging code until it functions correctly.";

export const TypingTest: React.FC<TypingTestProps> = ({
  onComplete,
  onReset,
  isActive,
  setIsActive,
}) => {
  const words = TARGET_PARAGRAPH.split(" ");
  
  const [typedWords, setTypedWords] = useState<string[]>([]);
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [activeInput, setActiveInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);
  const [testState, setTestState] = useState<"idle" | "running" | "completed">("idle");
  const [mistakes, setMistakes] = useState<Record<string, number>>({});
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [correctKeystrokes, setCorrectKeystrokes] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Calculate live stats
  const calculateWpm = useCallback(() => {
    const timeElapsed = 60 - timeLeft;
    const minutes = timeElapsed > 0 ? timeElapsed / 60 : 1 / 60;
    
    // Standard WPM: (correct characters / 5) / minutes
    return Math.round((correctKeystrokes / 5) / minutes);
  }, [timeLeft, correctKeystrokes]);

  const calculateAccuracy = useCallback(() => {
    if (totalKeystrokes === 0) return 100;
    const acc = (correctKeystrokes / totalKeystrokes) * 100;
    return Math.round(acc * 10) / 10;
  }, [correctKeystrokes, totalKeystrokes]);

  const handleReset = useCallback(() => {
    setIsResetting(true);
    setTimeout(() => setIsResetting(false), 500);

    setTypedWords([]);
    setActiveWordIndex(0);
    setActiveInput("");
    setTimeLeft(60);
    setTestState("idle");
    setMistakes({});
    setTotalKeystrokes(0);
    setCorrectKeystrokes(0);
    onReset();
  }, [onReset]);

  // Focus input when test is activated externally (e.g. from Hero)
  useEffect(() => {
    if (isActive) {
      if (testState === "completed") {
        handleReset();
      }
      setTimeout(() => {
        inputRef.current?.focus();
        setIsActive(false);
      }, 300);
    }
  }, [isActive, testState, handleReset, setIsActive]);

  // Timer Effect
  useEffect(() => {
    if (testState === "running") {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            setTestState("completed");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [testState]);

  // Complete test when timer hits 0 or all words typed
  useEffect(() => {
    if (testState === "completed") {
      const finalWpm = calculateWpm();
      const finalAccuracy = calculateAccuracy();
      onComplete(finalWpm, finalAccuracy, mistakes);
    }
  }, [testState, calculateWpm, calculateAccuracy, onComplete, mistakes]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    // Start timer on first character typed
    if (testState === "idle") {
      setTestState("running");
    }

    const currentTargetWord = words[activeWordIndex];

    // If space pressed, move to next word
    if (value.endsWith(" ")) {
      const wordTyped = value.trim();
      if (wordTyped.length > 0) {
        // Space keystroke itself is correct if the current typed word matches target
        const isWordCorrect = wordTyped === currentTargetWord;
        setTotalKeystrokes((prev) => prev + 1);
        if (isWordCorrect) {
          setCorrectKeystrokes((prev) => prev + 1); // space key count
        }

        const newTypedWords = [...typedWords, wordTyped];
        setTypedWords(newTypedWords);
        setActiveInput("");
        setActiveWordIndex((prev) => {
          const nextIndex = prev + 1;
          if (nextIndex >= words.length) {
            setTestState("completed");
          }
          return nextIndex;
        });
      }
      return;
    }

    // Keystroke logic for tracking mistakes & accuracy
    const isBackspace = value.length < activeInput.length;
    if (!isBackspace) {
      const charIndex = value.length - 1;
      const typedChar = value[charIndex];
      const targetChar = currentTargetWord[charIndex];

      setTotalKeystrokes((prev) => prev + 1);

      if (typedChar === targetChar) {
        setCorrectKeystrokes((prev) => prev + 1);
      } else {
        // Mistake recorded for target character
        if (targetChar) {
          const keyLabel = targetChar.toUpperCase();
          // Exclude space / special tracking format
          setMistakes((prev) => ({
            ...prev,
            [keyLabel]: (prev[keyLabel] || 0) + 1,
          }));
        }
      }
    } else {
      // Backspace counts: we don't reduce totalKeystrokes, but we reduce correct keystrokes if we deleted a correct char
      const deletedIndex = value.length;
      const deletedChar = activeInput[deletedIndex];
      const targetChar = currentTargetWord[deletedIndex];
      if (deletedChar === targetChar && targetChar !== undefined) {
        setCorrectKeystrokes((prev) => Math.max(0, prev - 1));
      }
    }

    setActiveInput(value);
  };

  // handleReset moved above

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Rendering helpers for characters in active word
  const renderActiveWord = (word: string) => {
    return (
      <span className="relative inline-block border-b-2 border-brand-accent/50 pb-0.5">
        {word.split("").map((char, index) => {
          let colorClass = "text-neutral-500";
          if (index < activeInput.length) {
            colorClass = activeInput[index] === char ? "text-white" : "text-red-500 underline decoration-red-500";
          }

          return (
            <span key={index} className={`${colorClass} transition-colors duration-150`}>
              {char}
            </span>
          );
        })}
        {/* Extra characters typed beyond target word length */}
        {activeInput.length > word.length &&
          activeInput.slice(word.length).split("").map((char, index) => (
            <span key={index} className="text-red-500 underline decoration-red-500">
              {char}
            </span>
          ))}
        {/* Blinking Cursor */}
        <span className="absolute bottom-0 h-5 w-[2px] bg-brand-accent animate-pulse" style={{ left: `${Math.min(activeInput.length, word.length) * 9.6}px`, top: "2px" }} />
      </span>
    );
  };

  return (
    <section id="practice" className="mx-auto max-w-4xl px-6 py-8">
      <div className="rounded-2xl border border-brand-border bg-brand-card p-6 md:p-8 shadow-2xl">
        
        {/* Stats Row */}
        <div className="flex items-center justify-between text-neutral-400">
          <div className="flex gap-10">
            <div>
              <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">Timer</div>
              <div className="text-2xl font-semibold font-mono text-white mt-1">
                {formatTimer(timeLeft)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">WPM</div>
              <div className="text-2xl font-semibold font-mono text-white mt-1">
                {testState === "idle" ? 0 : calculateWpm()}
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">Accuracy</div>
            <div className="text-2xl font-semibold font-mono text-white mt-1">
              {calculateAccuracy()}%
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 border-b border-brand-border" />

        {/* Typing Paragraph Block */}
        <div className="min-h-[120px] select-none text-justify font-mono text-lg leading-relaxed md:text-xl tracking-wide">
          {words.map((word, idx) => {
            const isCompleted = idx < activeWordIndex;
            const isActiveWord = idx === activeWordIndex;

            if (isCompleted) {
              const typed = typedWords[idx];
              const isCorrect = typed === word;
              return (
                <span
                  key={idx}
                  className={`inline-block mr-2.5 ${
                    isCorrect ? "text-white" : "text-red-500 underline decoration-red-500 underline-offset-4"
                  }`}
                >
                  {isCorrect ? word : typed}
                </span>
              );
            }

            if (isActiveWord) {
              return (
                <span key={idx} className="inline-block mr-2.5">
                  {renderActiveWord(word)}
                </span>
              );
            }

            // Future word
            return (
              <span key={idx} className="inline-block mr-2.5 text-neutral-600">
                {word}
              </span>
            );
          })}
        </div>

        {/* Input Box */}
        <div className="mt-8">
          <input
            ref={inputRef}
            type="text"
            value={activeInput}
            onChange={handleInputChange}
            disabled={testState === "completed"}
            placeholder="Start typing here..."
            className="w-full rounded-xl border border-brand-border bg-[#0a0b0d] px-5 py-3.5 text-white placeholder-neutral-600 focus:border-brand-accent focus:outline-none transition-all duration-200"
          />
        </div>

        {/* Reset Test Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-neutral-500 hover:text-white uppercase transition-colors"
          >
            <svg
              className={`h-3.5 w-3.5 ${isResetting ? "animate-spin-once" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3m-3-3v12"
              />
            </svg>
            Reset Test
          </button>
        </div>

      </div>
    </section>
  );
};
