import { Option } from "../types/user";

export const states: Record<string, Option[]> = {
  India: [
    {
      label: "Kerala",
      value: "Kerala",
    },
    {
      label: "Tamil Nadu",
      value: "Tamil Nadu",
    },
    {
      label: "Karnataka",
      value: "Karnataka",
    },
    {
      label: "Andhra Pradesh",
      value: "Andhra Pradesh",
    },
  ],

  USA: [
    {
      label: "California",
      value: "California",
    },
    {
      label: "Texas",
      value: "Texas",
    },
    {
      label: "Florida",
      value: "Florida",
    },
  ],

  UK: [
    {
      label: "England",
      value: "England",
    },
    {
      label: "Scotland",
      value: "Scotland",
    },
    {
      label: "Wales",
      value: "Wales",
    },
  ],
};