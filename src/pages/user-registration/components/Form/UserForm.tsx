import { Controller } from "react-hook-form";
import { Save, RotateCcw, X } from "lucide-react";
import { countries } from "../constants/countries";
import { states } from "../constants/states";
import { departments } from "../constants/departments";
import { User } from "../types/user";
import useUserForm from "../Hooks/userUserForm";
import { genders } from "../constants/gender";
import { CheckboxGroup, ConfirmDialog, Input, RadioGroup, Select, TextArea } from "../../../../components";

interface UserFormProps {
  onSave: (user: User) => void;
  editingUser: User | null;
  onCancelEdit: () => void;
}

const UserForm = ({ onSave, editingUser, onCancelEdit }: UserFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    errors,
    setValue,
    age,
    country,
    handleCountryChange,
    showConfirm,
    confirmSave,
    cancelSave,
    isEditing,
    reset,
  } = useUserForm({ onSave, editingUser });

  const stateOptions = country ? states[country] || [] : [];

  return (
    <div className="mx-auto w-full max-w-5xl rounded-2xl bg-slate-50/50 p-1 sm:p-2">
      <div className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl shadow-slate-100/50">

        <div className="border-b border-slate-100 bg-linear-to-r from-slate-50 to-white px-6 py-5">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                {isEditing ? "Modify Profile" : "User Registration"}
              </h3>
              <p className="text-xs text-slate-500"></p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            <Input
              label="First Name"
              required
              error={errors.firstName}
              {...register("firstName")}
            />

            <Input
              label="Last Name"
              required
              error={errors.lastName}
              {...register("lastName")}
            />

            <Input
              label="Date of Birth"
              type="date"
              required
              placeholder="dd-mm-yyyy"
              error={errors.dob}
              {...register("dob")}
            />

            <Input
              label="Age"
              type="number"
              required
              value={age ?? ""}
              disabled
              readOnly
              className="bg-slate-50 text-slate-500 opacity-80"
            />

            <div className="sm:col-span-2">
              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <Input
                    label="Phone Number"
                    required
                    error={errors.phone}
                    value={field.value}
                    onChange={(e) => {
                      const digitsOnly = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                      field.onChange(digitsOnly);
                    }}
                  />
                )}
              />
            </div>

            <div className="sm:col-span-2">
              <Input
                label="Email"
                type="email"
                required
                error={errors.email}
                {...register("email")}
              />
            </div>

            <div className="sm:col-span-2">
              <Controller
                name="country"
                control={control}
                render={({ field }) => (
                  <Select
                    label="Country"
                    required
                    options={countries}
                    error={errors.country}
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                      handleCountryChange();
                    }}
                  />
                )}
              />
            </div>

            <div className="sm:col-span-2">
              <Controller
  name="state"
  control={control}
  render={({ field }) => (
    <Select
      label="State"
      required
      options={stateOptions}
      error={errors.state}
      value={field.value}
      onChange={field.onChange}
    />
  )}
/>
            </div>

            <div className="col-span-full my-2 border-t border-slate-100" />

            <div className="col-span-full md:col-span-2 lg:col-span-2 bg-slate-50/60 rounded-xl p-4 border border-slate-100">
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    label="Gender *"
                    options={genders}
                    value={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.gender && (
                <small className="mt-1 block text-xs text-red-500">{errors.gender.message}</small>
              )}
            </div>

            <div className="col-span-full md:col-span-2 lg:col-span-2 bg-slate-50/60 rounded-xl p-4 border border-slate-100">
              <Controller
                name="departments"
                control={control}
                render={({ field }) => (
                  <CheckboxGroup
                    label="Departments *"
                    options={departments}
                    values={field.value || []}
                    onChange={field.onChange}
                  />
                )}
              />
              {errors.departments && (
                <small className="mt-1 block text-xs text-red-500">{errors.departments.message}</small>
              )}
            </div>

            <div className="col-span-full">
              <TextArea label="Address" {...register("address")} />
            </div>
          </div>

          <div className="mt-8 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-6 sm:flex-row">
            {isEditing && (
              <button
                type="button"
                onClick={onCancelEdit}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-800"
              >
                <X size={16} />
                Cancel
              </button>
            )}

            <button
              type="button"
              onClick={() => reset?.()}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-500 transition-all hover:bg-slate-50 hover:text-slate-700"
            >
              <RotateCcw size={16} />
              Reset Form
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition-all hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-[0.98]"
            >
              <Save size={16} />
              {isEditing ? "Update Changes" : "Save User"}
            </button>
          </div>
        </form>
      </div>

      <ConfirmDialog
        open={showConfirm}
        title="Confirm Submission"
        message={
          isEditing
            ? "Are you sure you want to update this user record?"
            : "Are you sure you want to save this user record?"
        }
        onYes={confirmSave}
        onNo={cancelSave}
      />
    </div>
  );
};

export default UserForm;