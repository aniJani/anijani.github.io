import s from "../untz.module.css";

export const metadata = {
  title: "Untz — Privacy",
  description: "Untz collects nothing. Your game stays on your device and in your own iCloud.",
};

export default function Privacy() {
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <p className={s.mark}>
          <a href="/untz/support"><span>Untz</span></a>
        </p>

        <hr className={s.rule} />
        <p className={s.label}>Untz</p>
        <h1 className={s.title}>Privacy</h1>

        <p className={s.body}>
          Untz collects nothing about you. There are no accounts, no analytics, no advertising
          and no tracking of any kind. No third-party analytics or advertising code is in the app.
        </p>

        <h2 className={s.h2}>Where your game lives</h2>
        <p className={s.body}>
          Your studio, your songs, the town and how far you have come are saved on your device.
        </p>
        <p className={s.body}>
          If you are signed in to iCloud, Untz also keeps a copy of the save in your own iCloud
          account, along with which tips you have already seen, so a new iPhone or iPad picks up
          where you left off. That copy sits in your iCloud storage, which Apple keeps for you; we
          cannot see it. To remove it, delete Untz&rsquo;s data under iCloud storage in Settings.
          Deleting the app removes what is on the device.
        </p>

        <h2 className={s.h2}>The microphone</h2>
        <p className={s.body}>
          Untz asks for the microphone only so you can hum a tune or beatbox a part for the band
          to play. What it hears is turned into notes on your device, then let go. The sound is not
          kept, and it is never sent anywhere.
        </p>

        <h2 className={s.h2}>What the app connects to</h2>
        <p className={s.body}>
          Only your own iCloud account, for the save described above. Untz has no server of its
          own and talks to no one else.
        </p>

        <h2 className={s.h2}>Your songs</h2>
        <p className={s.body}>
          Songs you export, as audio, separate tracks or a video, go only where you send them
          through the share sheet.
        </p>

        <h2 className={s.h2}>Children</h2>
        <p className={s.body}>
          Untz has no accounts, no messaging, no content shared between players and no
          advertising. It collects nothing from anyone, of any age.
        </p>

        <h2 className={s.h2}>Changes</h2>
        <p className={s.body}>
          If this ever changes, this page changes with it, and the date below moves.
        </p>

        <div className={s.foot}>
          <p>Last updated 30 November 2026.</p>
          <p>
            Questions: <a href="mailto:rajkarnikarjanit22@gmail.com">rajkarnikarjanit22@gmail.com</a>
          </p>
          <p>
            <a href="/untz/support">Support</a> &middot; <a href="/">anijani.github.io</a>
          </p>
        </div>
      </div>
    </main>
  );
}
