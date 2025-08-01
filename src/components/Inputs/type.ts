export type InputProps = {
  label: string;
  placeholder?: string;
  id: string;
  type?: string;
  value?: string;
  checked?: boolean;
  currentStep: number;
};

export type CheckBoxInputProps = {
  label: string;
  placeholder?: string;
  id: string;
  type?: string;
  value?: string;
  checked?: boolean;
  onChange?: () => void;
};
