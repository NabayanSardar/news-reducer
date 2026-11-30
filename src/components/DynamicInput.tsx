import { TextField } from "@mui/material";
import type { FieldErrors, FieldValues, Path, UseFormRegister } from "react-hook-form";

export type FieldType = "text" | "email" | "password" | "textarea";

export interface DynamicInputProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type?: FieldType | undefined;
  rows?: number;
  required?: boolean;
  register: UseFormRegister<T>;
  errors: FieldErrors<T>;
}




const DynamicInput = <T extends FieldValues>({
  name,
  label,
  type = "text",
  rows,
  required = false,
  register,
  errors,
}: DynamicInputProps<T>) => {
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <TextField
      label={
        required ? (
          <>
            {label} <span style={{ color: "red" }}>*</span>
          </>
        ) : (
          label
        )
      }
      type={type === "textarea" ? "text" : type}
      fullWidth
      multiline={type === "textarea"}
      rows={type === "textarea" ? (rows ?? 4) : undefined}
      error={!!errorMessage}
      helperText={errorMessage}
      {...register(name)}
    />
  );
};

export default DynamicInput;


// This is a generic React functional component named `DynamicInput`. It takes in several props, including `name`, `label`, `type`, `rows`, `required`, `register`, and `errors`. The component uses the `TextField` component from Material-UI to render an input field. It supports different input types, including text, email, password, and textarea. The component also handles validation errors by displaying error messages when applicable. The component is then exported as the default export of the module, allowing it to be imported and used in other parts of the application.