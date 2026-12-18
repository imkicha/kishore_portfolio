// Small presentational building blocks for the estimates form.

export const fieldId = (key) => `f-${key.replace(/\./g, '-')}`

export function Field({ label, name, error, hint, required, className = '', children }) {
  return (
    <div className={`est-field ${error ? 'has-error' : ''} ${className}`}>
      {label && (
        <label htmlFor={fieldId(name)} className="est-label">
          {label}
          {required && <span className="est-req" aria-hidden> *</span>}
        </label>
      )}
      {children}
      {error ? (
        <div className="est-error" id={`${fieldId(name)}-err`} role="alert">
          {error}
        </div>
      ) : (
        hint && <div className="est-hint">{hint}</div>
      )}
    </div>
  )
}

/**
 * Text-like input bound to a field key. `bind(key)` (from the editor) returns
 * { value, onChange, onBlur, error }.
 */
export function Input({ name, bind, type = 'text', as, rows = 3, ...rest }) {
  const b = bind(name)
  const props = {
    id: fieldId(name),
    name,
    value: b.value ?? '',
    onChange: (e) => b.onChange(e.target.value),
    onBlur: b.onBlur,
    'aria-invalid': b.error ? true : undefined,
    'aria-describedby': b.error ? `${fieldId(name)}-err` : undefined,
    className: 'est-input',
    ...rest
  }
  if (as === 'textarea') return <textarea rows={rows} {...props} />
  return <input type={type} {...props} />
}

export function Card({ title, icon: Icon, aside, children, id }) {
  return (
    <section className="est-card" id={id}>
      <div className="est-card-head">
        <h2 className="est-card-title">
          {Icon && <Icon size={16} aria-hidden />}
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}

export function Segmented({ value, options, onChange, label, small }) {
  return (
    <div className={`est-seg ${small ? 'is-small' : ''}`} role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          role="radio"
          aria-checked={value === o.value}
          className={value === o.value ? 'is-on' : ''}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
