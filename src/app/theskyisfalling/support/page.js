import s from "../sky.module.css";

export const metadata = {
  title: "The Sky Is Falling — Support",
  description: "Mio is late for school, toast in her mouth, and the sky is coming down. Help and contact.",
};

export default function Support() {
  return (
    <main className={s.page}>
      <div className={s.inner}>
        <p className={s.mark}>
          <span>The Sky Is Falling</span>
        </p>

        <div className={s.card}>
          <p className={s.label}>The Sky Is Falling</p>
          <h1 className={s.title}>Late for school. The sky is coming down.</h1>

          <p className={s.body}>
            Mio is running to school with toast in her mouth, and pieces of the sky keep landing
            on the road. The road tilts under their weight. Keep it level, keep running, and try
            to reach the gate before the 8:30 bell.
          </p>

          <h2 className={s.h2}>How to play</h2>
          <p className={s.body}>
            Drag anywhere on the screen to step left and right. That is the only control. When
            something lands, step to the other side to level the road. Let the road tip steeply
            and you score more, as long as she keeps her footing.
          </p>

          <h2 className={s.h2}>Your save</h2>
          <p className={s.body}>
            The game saves on its own as you play, on your device only. It is not backed up to a
            server, so deleting the app starts you over.
          </p>

          <h2 className={s.h2}>Something wrong?</h2>
          <p className={s.body}>
            A screen that will not close, a sound that is off, anything else &mdash; write, and
            say what you were doing and which iPhone you play on. That is usually enough to find
            it.
          </p>

          <div className={s.foot}>
            <p>
              <a href="mailto:rajkarnikarjanit22@gmail.com">rajkarnikarjanit22@gmail.com</a>
            </p>
            <p>
              <a href="/theskyisfalling/privacy">Privacy</a> &middot; <a href="/">anijani.github.io</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
