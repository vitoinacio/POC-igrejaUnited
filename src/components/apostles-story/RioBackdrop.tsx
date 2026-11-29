import Image from "next/image";
export function RioBackdrop() {
  return (
    <div className="ed-rio-wrap" aria-hidden="true">
      <Image
        unoptimized
        className="ed-rio px-rio"
        src="/images/united-editorial/rio.webp"
        alt=""
        fill
        sizes="35vw"
      />
    </div>
  );
}
