import { Form } from "react-bootstrap";

function AuthField({
  id,
  label,
  name,
  value,
  error,
  touched,
  onChange,
  onBlur,
  type = "text",
  autoComplete,
  placeholder,
  required = false,
  as,
  rows,
}) {
  const hasError = touched && !!error;
  const errorId = `${id}-error`;

  return (
    <Form.Group className="account-field" controlId={id}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        as={as}
        rows={rows}
        type={as ? undefined : type}
        name={name}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        isInvalid={hasError}
        aria-describedby={hasError ? errorId : undefined}
      />
      <Form.Control.Feedback id={errorId} type="invalid">
        {error}
      </Form.Control.Feedback>
    </Form.Group>
  );
}

export default AuthField;
