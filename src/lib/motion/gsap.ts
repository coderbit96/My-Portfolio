"use client";

import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

let registered = false;

export function getGsap() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }

  return { gsap, ScrollTrigger, SplitText };
}
