export default function Button({
  variant = 'primary', type = 'button', loading = false, disabled, className = '', children, ...rest
}) {
  return (
    <button type={type} className={`btn btn-${variant} ${className}`} disabled={disabled || loading} {...rest}>
      {loading ? 'Working…' : children}
    </button>
  );
}
