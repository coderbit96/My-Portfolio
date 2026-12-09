"use client";

import { useState, type PointerEvent, type MouseEvent } from "react";
import type { FaqItem } from "@/data/faq";

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  const openOnHover = (index: number, event: PointerEvent<HTMLDetailsElement>) => {
    if (event.pointerType === "mouse") setActiveQuestion(index);
  };

  const closeOnLeave = (event: PointerEvent<HTMLDetailsElement>) => {
    if (event.pointerType === "mouse") setActiveQuestion(null);
  };

  const toggleOnClick = (index: number, event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setActiveQuestion((active) => active === index ? null : index);
  };

  return (
    <>
      {items.map((faq, index) => (
        <details
          key={faq.question}
          className="faq-item"
          open={activeQuestion === index}
          onPointerEnter={(event) => openOnHover(index, event)}
          onPointerLeave={closeOnLeave}
        >
          <summary className="faq-item__question" data-cursor="link" onClick={(event) => toggleOnClick(index, event)}>
            <span>{faq.question}</span>
            <i className="faq-item__marker" aria-hidden="true" />
          </summary>
          <div className="faq-item__answer"><p>{faq.answer}</p></div>
        </details>
      ))}
    </>
  );
}
