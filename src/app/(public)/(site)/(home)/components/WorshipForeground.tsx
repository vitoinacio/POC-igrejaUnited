import Image from "next/image";
export function WorshipForeground() {
  return (
    <div className="px-worship" aria-hidden="true">
      <Image
        unoptimized
        className="px-frame-bg"
        src="/images/united-editorial/frameBg.webp"
        alt=""
        fill
        sizes="22vw"
      />
      <Image
        unoptimized
        className="px-hand"
        src="/images/united-editorial/hand.webp"
        alt=""
        fill
        sizes="22vw"
      />
      <div className="px-frame-light" />
    </div>
  );
}
