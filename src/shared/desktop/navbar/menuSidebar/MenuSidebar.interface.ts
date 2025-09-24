
export interface MenuSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  collapsed?: boolean;
}



export interface MenuItem {
  icon: React.ReactElement;
  label: string;
  path?: string;
}