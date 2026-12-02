import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
export function WorshipForeground() {
  return (
    <div className={cn("px-worship", homeStyles.pxWorship)} aria-hidden="true">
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
      <div className={cn("px-frame-light", homeStyles.pxFrameLight)} />
    </div>
  );
}
