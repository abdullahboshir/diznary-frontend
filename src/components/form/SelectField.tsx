"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Label } from "../ui/label";

type TOption = {
    value: string;
    label: string;
};

type TSelectProps = {
    name: string;
    label?: string;
    options: TOption[] | string[];
    placeholder?: string;
    required?: boolean;
};

const SelectField = ({
    name,
    label,
    options,
    placeholder = "Select an option",
    required = false,
}: TSelectProps) => {
    const { control } = useFormContext();

    const formattedOptions = options.map((opt) => {
        if (typeof opt === 'string') {
            return { value: opt, label: opt };
        }
        return opt;
    });

    return (
        <div className="space-y-2">
            <Label htmlFor={name}>
                {label} {required && <span className="text-red-500">*</span>}
            </Label>
            <Controller
                control={control}
                name={name}
                render={({ field, fieldState: { error } }) => (
                    <div className="relative">
                        <select
                            {...field}
                            className={`flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${error ? "border-red-500" : ""
                                }`}
                        >
                            <option value="" disabled>
                                {placeholder}
                            </option>
                            {formattedOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                        {error && (
                            <p className="text-sm text-red-500 mt-1">{error.message}</p>
                        )}
                    </div>
                )}
            />
        </div>
    );
};

export default SelectField;
