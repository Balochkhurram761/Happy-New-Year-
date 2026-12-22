"use client";

import Image from "next/image";
import { useState } from "react";

const snowflakes = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index * 0.73) % 14}s`,
  duration: `${9 + (index % 9)}s`,
  size: `${8 + (index % 13)}px`,
}));

const stars = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 47) % 100}%`,
  top: `${(index * 31) % 100}%`,
  delay: `${(index % 7) * 0.45}s`,
}));

export default function HolidayPage() {
  const [showEmails, setShowEmails] = useState(false);

  return (
    <main className="holiday-page">
      <div className="background-glow" aria-hidden="true" />

      <div className="snow-container" aria-hidden="true">
        {snowflakes.map((snow) => (
          <span
            key={snow.id}
            className="snowflake"
            style={{
              left: snow.left,
              animationDelay: snow.delay,
              animationDuration: snow.duration,
              fontSize: snow.size,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="stars-container" aria-hidden="true">
        {stars.map((star) => (
          <span
            key={star.id}
            className="gold-star"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
          >
            ✦
          </span>
        ))}
      </div>

      <section className="holiday-content">
        <header className="welcome-text">
          <span className="welcome-label">
            KOR TECH AUTO INDUSTRIES (PVT.) LTD.
          </span>
          <h1>Season&apos;s Greetings</h1>
          <p>
            Celebrating the joy of Christmas and welcoming a prosperous New
            Year together.
          </p>
        </header>

        <div className="poster-wrapper">
          <div className="poster-glow" aria-hidden="true" />
          <div className="poster-image">
            <Image
              src="/images/happy-new-year.webp"
              alt="KOR TECH Auto Industries Christmas and New Year greeting"
              width={1376}
              height={768}
              priority
              sizes="(max-width: 768px) 100vw, 1350px"
              className="main-poster"
            />
            <Image
              src="/images/santa.svg"
              alt="Santa Claus"
              width={320}
              height={430}
              className="santa-image"
            />
          </div>
        </div>

        <footer className="holiday-footer">
          <div className="footer-line" />
          <h2>Thank You for Being Part of Our Journey!</h2>
          <p>
            Wishing all our valued clients, partners and team members
            happiness, success and prosperity.
          </p>
          <div className="new-year">
            <span aria-hidden="true">✨</span> HAPPY NEW YEAR 2027
            <span aria-hidden="true">✨</span>
          </div>
          <div className="email-section">
            <button
              type="button"
              className="email-toggle"
              aria-expanded={showEmails}
              onClick={() => setShowEmails((visible) => !visible)}
            >
              {showEmails ? "Hide email addresses" : "Show email addresses"}
            </button>
            {showEmails && (
              <div className="email-list">
                <a href="mailto:ammad@kortechradiator.com">
                  ammad@kortechradiator.com
                </a>
                <a href="mailto:marketing@kortechradiator.com">
                  marketing@kortechradiator.com
                </a>
              </div>
            )}
          </div>
          <p className="copyright">
            © 2027 KOR TECH Auto Industries (Pvt.) Ltd. All Rights Reserved.
          </p>
        </footer>
      </section>
    </main>
  );
}
