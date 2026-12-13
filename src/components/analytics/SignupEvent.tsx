"use client";

import { useEffect } from "react";
import { sendGTMEvent } from "@next/third-parties/google";

const COOKIE = "cz_signup";

type Oaiq = (...args: unknown[]) => void;

/**
 * Sends the OpenAI ads conversion for a sign-up. The pixel setup script (root layout)
 * may not have run yet when this effect fires, so wait briefly for `window.oaiq`.
 * Don't define a stub here: the setup script skips loading if `oaiq` already exists.
 */
function sendOpenAISignup(triesLeft = 20) {
  const oaiq = (window as unknown as { oaiq?: Oaiq }).oaiq;
  if (oaiq) {
    oaiq("measure", "subscription_created", { type: "plan_enrollment" });
  } else if (triesLeft > 0) {
    setTimeout(() => sendOpenAISignup(triesLeft - 1), 500);
  }
}

/** Reads the one-time cookie set when a sign-up email is confirmed, then sends `sign_up` to GTM and the OpenAI pixel. */
export function SignupEvent() {
  useEffect(() => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
    if (!match) return;
    document.cookie = `${COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
    sendGTMEvent({ event: "sign_up", role: decodeURIComponent(match[1]) });
    sendOpenAISignup();
  }, []);
  return null;
}
