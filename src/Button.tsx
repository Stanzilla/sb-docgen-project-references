export interface ButtonProps {
  /** Text inside the button. */
  label: string;
  /** Visual weight of the button. */
  variant?: 'primary' | 'secondary';
}

export const Button = ({ label, variant = 'primary' }: ButtonProps) => (
  <button type="button" data-variant={variant}>
    {label}
  </button>
);
