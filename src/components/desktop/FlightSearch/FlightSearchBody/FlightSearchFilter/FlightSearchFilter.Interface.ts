
export interface FilterOption {
  id: string;
  label: string;
  count?: number;
  price?: number;

}
 
export interface SearchFilterProps {
  onClose?: () => void; 
}