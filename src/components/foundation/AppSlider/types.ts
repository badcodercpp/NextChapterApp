export interface AppSliderProps {
  value: number;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  disabled?: boolean;
  onValueChange?(value: number): void;
  onSlidingStart?(): void;
  onSlidingComplete?(value: number): void;
  className?: string;
  trackClassName?: string;
  accessibilityLabel?: string;
  thumbVisible?: boolean;
}
