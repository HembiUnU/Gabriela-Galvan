/** Glifo de Facebook: lucide no incluye marcas, se dibuja aquí. */
export function FacebookIcon({ className = "size-4", ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 3.926 23.094 9.101 24v-8.437H6.627v-3.49h2.474V9.9c0-3.499 2.07-5.431 5.223-5.431 1.51 0 3.09.27 3.09.27v3.42h-1.74c-1.716 0-2.25 1.073-2.25 2.174v2.61h3.83l-.611 3.49h-3.22V24C20.075 23.094 24 18.1 24 12.073Z" />
    </svg>
  );
}
