// Keep these informational until the church supplies its official profile URLs.
const socialProfiles: { name: string; href?: string }[] = [
  { name: "Instagram" },
  { name: "YouTube" },
];

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-primary">
      {socialProfiles.map(({ name, href }) => (
        <li key={name}>
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="public-focus inline-flex min-h-11 items-center gap-2 rounded-sm underline-offset-4 hover:underline">
              <img src={name === "Instagram" ? "/icons/instagram.svg" : "/icons/youtube.svg"} alt="" width={18} height={18} />{name}
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-2"><img src={name === "Instagram" ? "/icons/instagram.svg" : "/icons/youtube.svg"} alt="" width={18} height={18} />{name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
