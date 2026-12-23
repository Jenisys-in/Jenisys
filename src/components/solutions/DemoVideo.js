// Recording of /hvac/demo playing its built-in script. The phone crop is used on small screens.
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
      muted
      playsInline
      preload="none"
      poster={`/img/hvac-demo-${v.file}.jpg`}
      aria-label="Screen recording of the demo, no sound. A call is missed, the customer gets a text, answers three questions and picks a time, and the owner sees the booked job."
    >
      <source src={`/img/hvac-demo-${v.file}.mp4`} type="video/mp4" />
    </video>
  ));
}
