
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import {
  useAdmin,
  useCreateAdmin,
  useUpdateAdmin,
} from "../hooks/useAdmins";
import "./Admin.css";

const AdminForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const { data: response, isLoading: isFetching } = useAdmin(id);
  const createMutation = useCreateAdmin();
  const updateMutation = useUpdateAdmin();

  const admin =
    response?.data?.admin ??
    response?.data ??
    null;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (isEdit && admin) {
      reset({
        name: admin.name || "",
        email: admin.email || "",
        password: "",
      });
    }
  }, [admin, isEdit, reset]);

  const onSubmit = async (values) => {
    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
      };

      // Password is required only when creating.
      if (!isEdit) {
        payload.password = values.password;
      }

      if (isEdit) {
        await updateMutation.mutateAsync({
          id,
          payload,
        });

        toast.success("Admin updated successfully");
      } else {
        await createMutation.mutateAsync(payload);

        toast.success("Admin created successfully");
      }

      navigate("/admin/admin");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          `Unable to ${isEdit ? "update" : "create"} admin`
      );
    }
  };

  const isSubmitting =
    createMutation.isPending || updateMutation.isPending;

  if (isEdit && isFetching) {
    return <div className="admin-page">Loading admin details...</div>;
  }

  if (isEdit && !admin) {
    return <div className="admin-page">Admin not found.</div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>{isEdit ? "Update Admin" : "Create Admin"}</h2>
          <p>
            {isEdit
              ? "Update administrator information."
              : "Create a new administrator account."}
          </p>
        </div>
      </div>

      <form
        className="admin-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="admin-form-group">
          <label>Full Name *</label>
          <input
            type="text"
            placeholder="Enter full name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must contain at least 2 characters",
              },
            })}
          />
          {errors.name && (
            <span className="admin-field-error">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="admin-form-group">
          <label>Email Address *</label>
          <input
            type="email"
            placeholder="Enter email address"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
          />
          {errors.email && (
            <span className="admin-field-error">
              {errors.email.message}
            </span>
          )}
        </div>

        {!isEdit && (
          <div className="admin-form-group">
            <label>Password *</label>
            <input
              type="password"
              placeholder="Enter password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must contain at least 8 characters",
                },
              })}
            />
            {errors.password && (
              <span className="admin-field-error">
                {errors.password.message}
              </span>
            )}
          </div>
        )}

        <div className="admin-form-actions">
          <button
            type="button"
            className="admin-secondary-button"
            onClick={() => navigate("/admin/admin")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="admin-primary-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEdit
                ? "Update Admin"
                : "Create Admin"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminForm;
