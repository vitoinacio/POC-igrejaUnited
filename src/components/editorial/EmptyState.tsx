import Link from "next/link";
export function EmptyState({
  title,
  message,
  href,
  label,
  onClear,
}: {
  title: string;
  message?: string;
  href?: string;
  label?: string;
  onClear?: () => void;
}) {
  return (
    <div className="ed-empty" role="status">
      <h3>{title}</h3>
      {message && <p>{message}</p>}
      <div className="ed-empty-actions">
        {href && (
          <Link className="px-text-link" href={href}>
            {label ?? "Fale com a unidade"}
            <span aria-hidden="true">↗</span>
          </Link>
        )}
        {onClear && (
          <button className="px-text-link" type="button" onClick={onClear}>
            Limpar filtros<span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}
