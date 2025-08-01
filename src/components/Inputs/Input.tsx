import { forwardRef } from "react";
import { useFormContext } from "react-hook-form";

import { InputProps } from "./type";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, placeholder, id, type, currentStep, ...rest }, ref) => {
    const {
      formState: { errors },
    } = useFormContext();
    const errorMessage = errors[id]?.message as string | undefined;

    return (
      <div className="flex flex-col w-full max-w-[40rem] gap-20 bg-transparent">
        <label
          className="flex gap-2 text-2xl md:text-[40px] leading-none text-beige font-sora"
          htmlFor={id}
        >
          <span>{currentStep}.</span>
          <span dangerouslySetInnerHTML={{ __html: label || "" }}></span>
        </label>
        <div>
          <input
            className="w-full border-b text-beige border-beige bg-transparent px-8 py-3 outline-none text-2xl text-center md:text-start md:text-[40px] leading-none placeholder-[var(---color-beige)] placeholder:opacity-60"
            type={type}
            placeholder={placeholder}
            id={id}
            ref={ref}
            autoFocus
            {...rest}
          />
          {errorMessage && (
            <p className="px-8 py-2 text-base md:text-xl text-center md:text-start text-red-orange">
              {errorMessage}
            </p>
          )}
        </div>
      </div>
    );
  },
);

Input.displayName = "Input";
