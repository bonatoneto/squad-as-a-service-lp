"use client";

import { forwardRef } from "react";

import { CheckBoxInputProps } from "./type";

export const CheckBoxInput = forwardRef<HTMLInputElement, CheckBoxInputProps>(
  ({ id, label, value, onChange, ...rest }, ref) => {
    return (
      <div className="flex items-center gap-2 w-full">
        <input
          id={id}
          className="peer appearance-none w-5 h-5 hidden cursor-pointer"
          type="checkbox"
          value={value}
          ref={ref}
          onChange={onChange}
          {...rest}
        />
        <label
          className="w-full md:w-fit text-xl md:text-2xl peer-checked:bg-dark-secondary peer-checked:border-light-gray peer-checked:text-light-gray border-2 border-beige py-4 px-6 cursor-pointer transition-all duration-300 hover:bg-[#10110e34] text-nowrap text-beige"
          htmlFor={id}
        >
          {label}
        </label>
      </div>
    );
  },
);

CheckBoxInput.displayName = "CheckBoxInput";
