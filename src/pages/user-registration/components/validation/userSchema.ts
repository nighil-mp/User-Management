import * as yup from "yup";

export const userSchema = yup.object({
  firstName: yup
    .string()
    .required("First Name is required"),

  lastName: yup
    .string()
    .required("Last Name is required"),

  dob: yup
    .string()
    .required("Date of Birth is required"),

  age: yup
    .number()
    .required("Age is required"),

  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone Number is required"),

  email: yup
    .string()
    .email("Invalid Email")
    .required("Email is required"),

  gender: yup
    .string()
    .required("Gender is required"),

  address: yup
    .string(),

  country: yup
    .string()
    .required("Country is required"),

  state: yup
    .string()
    .required("State is required"),

  departments: yup
    .array()
    .of(yup.string())
    .min(1, "Select at least one department")
    .required(),
});