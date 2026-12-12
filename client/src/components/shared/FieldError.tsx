export function fieldErrorProps(fieldId: string, message?: string) {
  return {
    'aria-invalid': Boolean(message),
    'aria-describedby': message ? `${fieldId}-error` : undefined,
  };
}

export function FieldError({ fieldId, message }: { fieldId: string; message?: string }) {
  if (!message) return null;
  return <p id={`${fieldId}-error`} className="text-sm text-red-700 dark:text-red-300">{message}</p>;
}
