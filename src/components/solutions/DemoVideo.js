// Recording of /hvac/demo playing its built-in script. The phone crop is used on small screens.
// The voice is computer-generated (Kokoro, Apache 2.0) and the .vtt files hold the words it says.
// Re-record it when the demo page changes.
const SIZES = [
  { file: "wide", cls: "hidden md:block", w: 1280, h: 720 },
  { file: "phone", cls: "md:hidden", w: 480, h: 860 },
];

export default function DemoVideo() {
  return SIZES.map((v) => (
    <video
      key={v.file}
      className={`h-auto w-full ${v.cls}`}
      width={v.w}
      height={v.h}
      controls
      playsInline
      preload="none"
      poster={`/img/hvac-demo-${v.file}.jpg`}
      aria-label="Screen recording of the demo with a voice-over. A call is missed, the customer gets a text, answers three questions and picks a time, and the owner sees the booked job."
    >
      <source src={`/img/hvac-demo-${v.file}.mp4`} type="video/mp4" />
      <track kind="captions" src={`/img/hvac-demo-${v.file}.vtt`} srcLang="en" label="English" default />
    </video>
  ));
}
