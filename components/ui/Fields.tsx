import type { ReactNode } from "react";

type Base = { id: string; label: string; hint?: string; error?: string };

function Wrap({ id, label, hint, error, children }: Base & { children: ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && !error && <span className="small muted">{hint}</span>}
      {error && (
        <span className="small field-error" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}

export function TextField(
  props: Base & {
    value: string;
    onChange: (v: string) => void;
    type?: "text" | "search" | "password" | "email";
    ltr?: boolean;
    placeholder?: string;
    autoComplete?: string;
  },
) {
  const { id, value, onChange, type = "text", ltr, placeholder, autoComplete, error } = props;
  return (
    <Wrap {...props}>
      <input
        id={id}
        type={type}
        dir={ltr ? "ltr" : undefined}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </Wrap>
  );
}

export function TextAreaField(props: Base & { value: string; onChange: (v: string) => void; rows?: number }) {
  const { id, value, onChange, rows = 4, error } = props;
  return (
    <Wrap {...props}>
      <textarea
        id={id}
        rows={rows}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    </Wrap>
  );
}

export type Option = { value: string; label: string };

export function SelectField(props: Base & { value: string; onChange: (v: string) => void; options: Option[] }) {
  const { id, value, onChange, options } = props;
  return (
    <Wrap {...props}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrap>
  );
}
