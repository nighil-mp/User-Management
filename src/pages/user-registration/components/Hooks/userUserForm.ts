import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { User } from "../types/user";
import { userSchema } from "../validation/userSchema";

import { generateId } from "../../../../utils/generateid";
import { calculateAge } from "../../../../utils/calculateAge";


type FormValues = Omit<User, "id">;

interface UseUserFormProps {
  onSave: (user: User) => void;
  editingUser: User | null;
}

const defaultValues: FormValues = {
  firstName: "",
  lastName: "",
  dob: "",
  age: 0,
  phone: "",
  email: "",
  gender: "",
  address: "",
  country: "",
  state: "",
  departments: [],
};

const useUserForm = ({ onSave, editingUser }: UseUserFormProps) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [pendingUser, setPendingUser] = useState<User | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(userSchema) as any,
    defaultValues,
  });

  const dob = useWatch({ control, name: "dob" });
  const country = useWatch({ control, name: "country" });
  const age = useWatch({ control, name: "age" });

  // Auto-calculate age whenever DOB changes
  useEffect(() => {
    if (dob) {
      setValue("age", calculateAge(dob), { shouldValidate: true });
    }
  }, [dob, setValue]);

  // Load the selected user into the form when editing starts/stops
  useEffect(() => {
    if (editingUser) {
      reset(editingUser);
    } else {
      reset(defaultValues);
    }
  }, [editingUser, reset]);

  const handleCountryChange = () => {
    setValue("state", "");
  };

  const onSubmit = (data: FormValues) => {
    const user: User = {
      ...data,
      id: editingUser ? editingUser.id : generateId(),
    };
    setPendingUser(user);
    setShowConfirm(true);
  };

  const confirmSave = () => {
    if (pendingUser) {
      onSave(pendingUser);
    }
    setShowConfirm(false);
    setPendingUser(null);
    reset(defaultValues);
  };

  const cancelSave = () => {
    setShowConfirm(false);
    setPendingUser(null);
  };

  return {
    register,
    control,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    setValue,
    reset,
    age,
    country,
    handleCountryChange,
    showConfirm,
    confirmSave,
    cancelSave,
    isEditing: !!editingUser,
  };
};

export default useUserForm;