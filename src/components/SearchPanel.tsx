import type { SearchResult } from "../types";

interface SearchPanelProps {
  query: string;
  results: SearchResult[];
  onSelect: (item: SearchResult) => void;
  onClose: () => void;
}

export function SearchPanel({ query, results, onSelect, onClose }: SearchPanelProps) {
  if (!query.trim()) return null;

  return (
    <div className="search-panel" role="region" aria-label="Search results">
      <div className="search-panel__header">
        <span>
          Results for &quot;{query}&quot;
        </span>
        <button type="button" className="search-panel__close" onClick={onClose}>
          Clear
        </button>
      </div>
      {results.length === 0 ? (
        <p className="search-panel__empty">No matching sections. Try &quot;steel&quot;, &quot;team&quot;, or &quot;contact&quot;.</p>
      ) : (
        <ul>
          {results.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => onSelect(item)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}