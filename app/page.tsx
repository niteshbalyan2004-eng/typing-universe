"use client";

import { useState, useEffect, useRef } from "react";

export default function Home() {
  const [sampleText, setSampleText] = useState(
    "India is known for its rich cultural heritage and diverse languages."
  );
  const [input, setInput] = useState("");
  const [time, setTime] = useState(60);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (started && time > 0) {
      const timer = setTimeout(() => setTime(time - 1), 1000);
      return () => clearTimeout(timer);
    } else if (time === 0) {
      setFinished(true);
    }
  }, [time, started]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!started) setStarted(true);
    setInput(e.target.value);
  };

  const words = sampleText.split(" ");
  const inputWords = input.trim().split(" ");
  const correctWords = inputWords.filter((word, i) => word === words[i]).length;
  const wpm = Math.round((correctWords / (60 - time)) * 60) || 0;

  const handleRestart = async () => {
    const res = await fetch("/api/getText");
    const data = await res.json();
    setSampleText(data.text);
    setInput("");
    setTime(60);
    setStarted(false);
    setFinished(false);
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-blue-700">Typing Universe</h1>
        <div className="space-x-6">
          <a href="#" className="text-gray-700 hover:text-blue-700">Home</a>
          <a href="#" className="text-gray-700 hover:text-blue-700">Practice</a>
          <a href="#" className="text-gray-700 hover:text-blue-700">Stats</a>
          <a href="#" className="text-gray-700 hover:text-blue-700">Premium</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-16 px-6">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">Master Typing Skills the Fun Way</h2>
        <p className="text-lg text-gray-700 mb-6">Practice, Improve, Compete, and Track Your Progress</p>
        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            Start Typing Now
          </button>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition">
            Subscribe Premium
          </button>
        </div>
      </section>

      {/* Typing Test Card */}
      <section className="flex justify-center mb-16 px-4">
        <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-3xl">
          <p className="mb-6 text-lg leading-8 text-gray-800 max-h-48 overflow-y-auto">
            {words.map((word, i) => {
              let color = "text-gray-800";
              if (inputWords[i] === undefined) color = "text-gray-800";
              else if (inputWords[i] === word) color = "text-green-600 font-semibold";
              else color = "text-red-600 font-semibold";
              return (
                <span key={i} className={`${color} mr-2 mb-1 inline-block`}>
                  {word}
                </span>
              );
            })}
          </p>
          <input
            type="text"
            value={input}
            onChange={handleChange}
            disabled={finished}
            ref={inputRef}
            className="border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg p-3 w-full text-lg mb-4"
            placeholder="Start typing here..."
          />
          <p className="text-center text-blue-700 font-semibold mb-4">Time left: {time}s</p>
          {finished ? (
            <div className="text-center">
              <p className="text-green-700 font-bold mb-2">Correct Words: {correctWords} / {words.length}</p>
              <p className="text-blue-700 font-bold mb-4">WPM: {wpm}</p>
              <button
                onClick={handleRestart}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Restart Test
              </button>
            </div>
          ) : (
            <p className="text-gray-500 text-center">Start typing to begin!</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white p-6 text-center shadow-inner">
        <p className="text-gray-600">© 2026 Typing Universe. All rights reserved.</p>
      </footer>
    </div>
  );
}
