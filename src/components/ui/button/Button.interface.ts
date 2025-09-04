export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  bgColor?: string;
  textColor?: string;
  rounded?: string;
  border?: string;
  icon?: React.ReactNode; 
  children?: React.ReactNode;
  className?: string;
}