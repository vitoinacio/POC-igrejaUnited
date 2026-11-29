import Image from "next/image";
export function ApostlesCollage({
  className = "",
  inset = "/images/united-editorial/storyInset.webp",
}: {
  className?: string;
  inset?: string;
}) {
  return (
    <div className={"apostles-collage " + className}>
      <span className="apostles-paper" aria-hidden="true" />
      <Image
        unoptimized
        className="apostles-portrait"
        src="/images/editorial-official/apostolos.webp"
        alt="Apóstolos Josh e Hanna Adams"
        fill
        sizes="(max-width:740px) 48vw, 45vw"
      />
      <div className="apostles-inset px-inset">
        <Image
          unoptimized
          src={inset}
          alt="Um momento de adoração"
          fill
          sizes="(max-width:740px) 26vw, 18vw"
        />
      </div>
    </div>
  );
}
