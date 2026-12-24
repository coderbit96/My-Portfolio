"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

const clocks = [
  { flag: "🇬🇧", country: "United Kingdom", city: "London", timeZone: "Europe/London", color: "#ff4d6d", face: 7 },
  { flag: "🇲🇽", country: "Mexico", city: "Mexico City", timeZone: "America/Mexico_City", color: "#4cc9f0", face: 8 },
  { flag: "🇮🇹", country: "Italy", city: "Rome", timeZone: "Europe/Rome", color: "#ffa62b", face: 9 },
  { flag: "🇺🇸", country: "United States", city: "New York", timeZone: "America/New_York", color: "#a77bff", face: 1 },
  { flag: "🇨🇳", country: "China", city: "Beijing", timeZone: "Asia/Shanghai", color: "#ff8a2a", face: 0 },
  { flag: "🇮🇳", country: "India", city: "New Delhi", timeZone: "Asia/Kolkata", color: "#2bff88", face: 2 }
];

const roman = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

function point(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;
  // Keep SVG coordinates identical across server and browser math runtimes.
  return {
    x: Number((radius * Math.sin(radians)).toFixed(1)),
    y: Number((-radius * Math.cos(radians)).toFixed(1))
  };
}

function starPoints(points: number, outer: number, inner: number) {
  return Array.from({ length: points * 2 }, (_, index) => {
    const position = point((index * 180) / points, index % 2 ? inner : outer);
    return `${position.x.toFixed(1)},${position.y.toFixed(1)}`;
  }).join(" ");
}

function gearPoints(teeth: number, inner: number, outer: number) {
  const points: string[] = [];
  for (let index = 0; index < teeth; index += 1) {
    const base = (index * 360) / teeth;
    for (const [offset, radius] of [[-0.32, inner], [-0.2, outer], [0.2, outer], [0.32, inner]]) {
      const position = point(base + (offset * 360) / teeth, radius);
      points.push(`${position.x.toFixed(1)},${position.y.toFixed(1)}`);
    }
  }
  return points.join(" ");
}

function ClockFace({ face, color, seconds, hourAngle, minuteAngle }: {
  face: number;
  color: string;
  seconds: number;
  hourAngle: number;
  minuteAngle: number;
}) {
  const tickCount = face === 2 ? 12 : 60;
  const ticks = Array.from({ length: tickCount }, (_, index) => {
    const major = index % (tickCount === 12 ? 3 : 5) === 0;
    return (
      <line
        key={index}
        y1={face === 2 ? -76 : -80}
        y2={major ? -67 : -75}
        stroke={color}
        strokeWidth={major ? 2.6 : 1.1}
        strokeLinecap="round"
        transform={`rotate(${(index * 360) / tickCount})`}
        opacity={face === 1 ? 0.6 : 1}
      />
    );
  });

  let dial: ReactNode;
  if (face === 8) {
    dial = <><polygon points={starPoints(24, 92, 80)} fill={color} /><circle r="73" fill="none" />{Array.from({ length: 12 }, (_, i) => {
      const p = point(i * 30, 55);
      return <text key={i} x={p.x} y={p.y} fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle" dominantBaseline="central">{i || 12}</text>;
    })}</>;
  } else if (face === 9) {
    dial = <><polygon points={gearPoints(18, 80, 92)} fill="none" stroke={color} strokeWidth="3.5" strokeLinejoin="round" /><circle r="70" fill="none" stroke={color} strokeWidth="1.2" strokeDasharray="1 5" />{[12, 3, 6, 9].map((value, i) => {
      const p = point(i * 90, 53);
      return <text key={value} x={p.x} y={p.y} fill="var(--text-primary)" fontSize="11" fontWeight="700" textAnchor="middle" dominantBaseline="central">{value}</text>;
    })}</>;
  } else if (face === 7) {
    dial = <><circle r="88" fill="none" stroke={color} strokeWidth="4" /><circle r="80" fill="none" stroke={color} strokeWidth="1" opacity=".7" />{ticks}{roman.map((value, i) => {
      const p = point(i * 30, 58);
      return <text key={value + i} x={p.x} y={p.y} fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="Georgia,serif" textAnchor="middle" dominantBaseline="central">{value}</text>;
    })}</>;
  } else if (face === 1) {
    dial = <><circle r="86" fill="none" stroke={color} strokeWidth="7" opacity=".25" /><circle r="86" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeDasharray="540.4" strokeDashoffset={540.4 * (1 - seconds / 60)} transform="rotate(-90)" /><circle r="68" fill="none" stroke={color} strokeWidth=".8" opacity=".5" />{Array.from({ length: 12 }, (_, i) => {
      const p = point(i * 30, 56);
      return <text key={i} x={p.x} y={p.y} fill="var(--text-primary)" fontSize="9" fontWeight="700" textAnchor="middle" dominantBaseline="central">{i || 12}</text>;
    })}</>;
  } else if (face === 2) {
    dial = <><circle r="88" fill="none" stroke={color} strokeWidth="2.5" />{Array.from({ length: 12 }, (_, i) => {
      const p = point(i * 30, 76);
      return <circle key={i} cx={p.x} cy={p.y} r={i % 3 === 0 ? 5.5 : 2.5} fill={color} />;
    })}</>;
  } else {
    dial = <><circle r="86" fill="none" stroke={color} strokeWidth="6" />{ticks}{[12, 3, 6, 9].map((value, i) => {
      const p = point(i * 90, 56);
      return <text key={value} x={p.x} y={p.y} fill="var(--text-primary)" fontSize="10" fontWeight="700" textAnchor="middle" dominantBaseline="central">{value}</text>;
    })}</>;
  }

  return (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      {dial}
      <g transform={`rotate(${hourAngle})`}><line y1="8" y2="-40" stroke={color} strokeWidth="6" strokeLinecap="round" /></g>
      <g transform={`rotate(${minuteAngle})`}><line y1="10" y2="-62" stroke={color} strokeWidth="4" strokeLinecap="round" /></g>
      <g transform={`rotate(${seconds * 6})`}><line y1="22" y2="-72" stroke="var(--text-primary)" strokeOpacity=".85" strokeWidth="1.3" strokeLinecap="round" /></g>
      <circle r="5" fill={color} stroke="var(--background)" strokeWidth="1.8" />
    </svg>
  );
}

function localTime(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => Number(parts.find((entry) => entry.type === type)?.value ?? 0);
  return { hour: part("hour"), minute: part("minute"), second: part("second") };
}

export default function WorldClockBoard() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="ty-clocks" aria-label="World clocks">
      <h2 className="ty-clocks-title">BEST WORLD CLOCKS</h2>
      <div className="ty-clocks-grid">
        {clocks.map((clock, index) => {
          const time = now ? localTime(now, clock.timeZone) : null;
          const hour = time?.hour ?? 0;
          const minute = time?.minute ?? 0;
          const second = time?.second ?? 0;
          const hour12 = hour % 12 || 12;
          const timeText = time ? `${String(hour12).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}` : "--:--:--";
          const cardStyle = { "--clock-color": clock.color, animationDelay: `${index * 0.5}s` } as CSSProperties;

          return (
            <article className="ty-clock-card" style={cardStyle} key={clock.timeZone} aria-label={`${clock.city}: ${timeText}${time ? ` ${hour < 12 ? "AM" : "PM"}` : ""}`}>
              <div className="ty-clock-name">#{index + 1} {clock.flag} {clock.country}</div>
              <div className="ty-clock-city">{clock.city}</div>
              <ClockFace
                face={clock.face}
                color={clock.color}
                seconds={second}
                hourAngle={hour * 30 + minute / 2 + second / 120}
                minuteAngle={minute * 6 + second / 10}
              />
              <div className="ty-clock-time" aria-live="off">{timeText}{time && <small>{hour < 12 ? "AM" : "PM"}</small>}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
