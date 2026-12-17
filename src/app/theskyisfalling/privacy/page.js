import s from "../sky.module.css";

export const metadata = {
  title: "The Sky Is Falling — Privacy",
  description: "The Sky Is Falling collects nothing. Your save stays on your device.",
};

export default function Privacy() {
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <p className={s.mark}>
          <a href="/theskyisfalling/support"><span>The Sky Is Falling</span></a>
        </p>

        <div className={s.card}>
          <p className={s.label}>The Sky Is Falling</p>
          <h1 className={s.title}>Privacy</h1>

          <p className={s.body}>
            The Sky Is Falling collects nothing about you. There are no accounts, no analytics,
            no advertising and no tracking of any kind. No third-party analytics or advertising
            code is in the app.
          </p>

          <h2 className={s.h2}>Where your game lives</h2>
          <p className={s.body}>
            Your best score, the notebook pages you have found and your run of mornings are
            saved in one small file on your device. Nothing else keeps a copy. Deleting the
            app deletes it.
          </p>

          <h2 className={s.h2}>What the app connects to</h2>
          <p className={s.body}>
            Nothing. The game has no server and makes no network connections. It plays the same
            in airplane mode.
          </p>

          <h2 className={s.h2}>What it asks to use</h2>
          <p className={s.body}>
            Nothing. It never asks for the camera, the microphone, your photos, your location or
            your contacts.
          </p>

          <h2 className={s.h2}>Children</h2>
          <p className={s.body}>
            The game has no accounts, no messaging, no content shared between players and no
            advertising. It collects nothing from anyone, of any age.
          </p>

          <h2 className={s.h2}>Changes</h2>
          <p className={s.body}>
            If this ever changes, this page changes with it, and the date below moves.
          </p>

          <div className={s.foot}>
            <p>Last updated 16 December 2026.</p>
            <p>
              Questions: <a href="mailto:rajkarnikarjanit22@gmail.com">rajkarnikarjanit22@gmail.com</a>
            </p>
            <p>
              <a href="/theskyisfalling/support">Support</a> &middot; <a href="/">anijani.github.io</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
