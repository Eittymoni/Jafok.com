export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  htmlFor?: string;
  label?: string;
  name: string;
  type?: string;
  className?: string;
  placeholder?: string;
  required?: boolean;
}