function Button({ type, id, className, onClick, disabled, children, ariaLabel}) {
  return (
    <button
      type={type}
      key={id}
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

export default Button;
