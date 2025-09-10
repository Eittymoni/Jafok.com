
export interface MenuSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}



export interface MenuItem {
  icon: React.ReactElement;
  label: string;
  path?: string;
}