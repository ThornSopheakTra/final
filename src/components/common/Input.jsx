import { useId } from 'react';

export default function Input({ label, error, hint, id, ...rest }) {
  const generated = useId();
  const inputId = id || generated;
  return (
    <div className="field">
      {label && <label htmlFor={inputId}>{label}</label>}
      <input id={inputId} aria-invalid={Boolean(error)} {...rest} />
      {error ? <p className="field-error">{error}</p> : hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}
