export function TextField({ label, error, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}{props.required && <span className="text-rose-500"> *</span>}</label>}
      <input className="input" {...props} />
      {error && <p className="mt-1 text-xs font-medium text-rose-500">{error}</p>}
    </div>
  )
}

export function TextArea({ label, error, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}{props.required && <span className="text-rose-500"> *</span>}</label>}
      <textarea className="input min-h-[110px] resize-y" {...props} />
      {error && <p className="mt-1 text-xs font-medium text-rose-500">{error}</p>}
    </div>
  )
}

export function SelectField({ label, error, options = [], placeholder = 'Select…', className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}{props.required && <span className="text-rose-500"> *</span>}</label>}
      <select className="input" {...props}>
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          typeof opt === 'string'
            ? <option key={opt} value={opt}>{opt}</option>
            : <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs font-medium text-rose-500">{error}</p>}
    </div>
  )
}
