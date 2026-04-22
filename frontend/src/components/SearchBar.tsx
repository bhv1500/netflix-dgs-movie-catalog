import { useState, useCallback } from "react";

interface Props {
  onSearch: (query: string) => void;
  onClear: () => void;
}

export function SearchBar({ onSearch, onClear }: Props) {
  const [value, setValue] = useState("");

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = value.trim();
      if (trimmed) onSearch(trimmed);
    },
    [value, onSearch]
  );

  const clear = useCallback(() => {
    setValue("");
    onClear();
  }, [onClear]);

  return (
    <form onSubmit={submit} style={styles.form}>
      <input
        type="text"
        placeholder="Search movies…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={styles.input}
      />
      <button type="submit" style={styles.btn}>Search</button>
      {value && (
        <button type="button" onClick={clear} style={{ ...styles.btn, background: "#555" }}>
          Clear
        </button>
      )}
    </form>
  );
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: "flex",
    gap: 8,
    alignItems: "center",
  },
  input: {
    padding: "8px 14px",
    borderRadius: 4,
    border: "none",
    background: "#333",
    color: "#fff",
    fontSize: 14,
    width: 280,
    outline: "none",
  },
  btn: {
    padding: "8px 16px",
    borderRadius: 4,
    border: "none",
    background: "#e50914",
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
  },
};
