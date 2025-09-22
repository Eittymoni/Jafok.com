"use client"; 

import Button from "@/components/ui/button/Button";
import { useForm, FormProvider, SubmitHandler } from "react-hook-form";


interface FormProps<TFormValues> {
  onSubmit: SubmitHandler<TFormValues>;
  isLoading?: boolean;
  children: React.ReactNode;
  btnName?: string;
  disabled?: boolean;
}

const Form = <TFormValues extends Record<string, any>>({
  onSubmit,
  isLoading = false,
  children,
  btnName,
  disabled = false,
}: FormProps<TFormValues>) => {
  const methods = useForm<TFormValues>();

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        {children}
        {btnName && (
          <Button
            disabled={isLoading || disabled}
            className={isLoading ? "!cursor-not-allowed opacity-60" : ""}
            type="submit"
        
          />
        )}
      </form>
    </FormProvider>
  );
};

export default Form;
