import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { SplitText } from "gsap/SplitText";
import {MotionPathPlugin} from 'gsap/MotionPathPlugin'
import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin'

export default defineNuxtPlugin(nuxtApp => {
  if (process.client) {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText , MotionPathPlugin, DrawSVGPlugin);
  }

  return {
    provide: {
      gsap,
      ScrollTrigger,
      ScrollToPlugin,
      SplitText,
      MotionPathPlugin,
      DrawSVGPlugin
    },
  };
});
