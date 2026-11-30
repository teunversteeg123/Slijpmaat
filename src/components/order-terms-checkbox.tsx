export const ORDER_TERMS_ERROR = 'Vink aan dat je akkoord gaat om verder te gaan.';

interface OrderTermsCheckboxProps {
  id: string;
  checked: boolean;
  invalid: boolean;
  onChange: (checked: boolean) => void;
}

export function OrderTermsCheckbox({ id, checked, invalid, onChange }: OrderTermsCheckboxProps) {
  const errorId = `${id}-error`;
  const linkClass = 'text-[#315F3B] underline underline-offset-2 hover:text-[#203728]';

  return (
    <div className={`mt-3 rounded-xl border px-3 ${invalid ? 'border-red-600 bg-[#FFF3F1] text-[#8B2921]' : 'border-[#d9e1d7] bg-white text-[#203728]'}`}>
      <label htmlFor={id} className="flex min-h-11 cursor-pointer items-center gap-2.5 py-2 text-[0.625rem] leading-snug font-semibold">
        <input
          id={id}
          type="checkbox"
          required
          checked={checked}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="size-4 shrink-0 accent-[#3B7F4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        />
        <span>
          Ik ga akkoord met de <a href="/algemene-voorwaarden/" target="_blank" rel="noopener noreferrer" className={linkClass}>algemene voorwaarden</a> en de <a href="/privacyverklaring/" target="_blank" rel="noopener noreferrer" className={linkClass}>privacyverklaring</a>.
        </span>
      </label>
      {invalid && <p id={errorId} role="alert" className="pb-2 text-xs font-semibold">{ORDER_TERMS_ERROR}</p>}
    </div>
  );
}
