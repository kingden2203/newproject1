import { useEffect, useState } from "react";

export default function Hero() {
  const texts = ["Made Simple", "AI-Powered", "For Everyone"];
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const speed = isDeleting ? 100 : 150;

    const timeout = setTimeout(() => {
      setCharIndex((prev) => prev + (isDeleting ? -1 : 1));

      if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Dental Health <br />
          Screening <span className="typing-text">{texts[textIndex].substring(0, charIndex)}</span>
        </h1>
        <p>
          Upload images of your teeth and receive instant AI-powered analysis.
        </p>

        <div className="hero-buttons">
          <button className="btn-primary">Upload Image</button>
          <button className="btn-secondary">Get Started</button>
        </div>
      </div>

      <div className="ai-card">
        <h3>AI-Powered Analysis</h3>
        <p>Advanced machine learning for dental screening</p>
      </div>
    </section>
  );
}
