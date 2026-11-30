import s from "../untz.module.css";

export const metadata = {
  title: "Untz — Support",
  description: "Inherit Grandma Bela's studio and bring the music back to a quiet town. Help and contact.",
};

export default function Support() {
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <p className={s.mark}>
          <span>Untz</span>
        </p>

        <hr className={s.rule} />
        <p className={s.label}>Untz</p>
        <h1 className={s.title}>Bring the music back to Little Humming.</h1>

        <p className={s.body}>
          You inherit Grandma Bela&rsquo;s dusty recording studio in a town that has gone quiet.
          Neighbours drop by asking for songs, and you make each one with a band of animal
          musicians. You never need to know music: the band keeps everything in key and in time.
        </p>

        <h2 className={s.h2}>The microphone</h2>
        <p className={s.body}>
          Untz asks for the microphone the first time you hum a tune or beatbox a part. If you
          said no and want it now, open Settings, find Untz, and turn on Microphone.
        </p>

        <h2 className={s.h2}>Your save</h2>
        <p className={s.body}>
          The game saves on its own as you play. If you are signed in to iCloud, a copy is kept in
          your own iCloud account, so a new iPhone or iPad, or the app installed again, picks up
          where you left off.
        </p>

        <h2 className={s.h2}>Your songs</h2>
        <p className={s.body}>
          Any finished song can be exported as audio, as separate tracks for each musician, or as
          a video of the band playing it. Songs you make are yours to keep, share and release.
        </p>

        <h2 className={s.h2}>Something wrong?</h2>
        <p className={s.body}>
          A sound that is off, a screen that will not close, anything else &mdash; write, and say
          what you were doing and which device you play on. That is usually enough to find it.
        </p>

        <div className={s.foot}>
          <p>
            <a href="mailto:rajkarnikarjanit22@gmail.com">rajkarnikarjanit22@gmail.com</a>
          </p>
          <p>
            <a href="/untz/privacy">Privacy</a> &middot; <a href="/">anijani.github.io</a>
          </p>
        </div>
      </div>
    </main>
  );
}
