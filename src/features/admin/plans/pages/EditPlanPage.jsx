
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Save, RefreshCw } from "lucide-react";

import {
  usePlanDetails,
  useUpdatePlan,
} from "../hooks/usePlans";

import "./PlanForm.css";

const initialForm = {
  name: "",
  description: "",
  plan_for: "CLIENT",
  amount: "",
  currency: "INR",
  billing_interval: "MONTH",
  interval_count: "1",
  total_billing_cycles: "",
  is_active: true,
};

const extractPlan = (response) => {
  return response?.data?.data ?? response?.data ?? response;
};

function EditPlanPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = usePlanDetails(id);

  const updatePlanMutation = useUpdatePlan();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [formInitialized, setFormInitialized] = useState(false);

  // Populate form after the plan details are fetched.
  useEffect(() => {
    if (!data) return;

    const plan = extractPlan(data);

    if (!plan || !plan.id) return;

    setForm({
      name: plan.name ?? "",
      description: plan.description ?? "",
      plan_for: plan.plan_for ?? "CLIENT",

      // Backend stores amount in paise.
      // Display amount in rupees.
      amount:
        plan.amount !== null && plan.amount !== undefined
          ? String(Number(plan.amount) / 100)
          : "",

      currency: plan.currency ?? "INR",
      billing_interval: plan.billing_interval ?? "MONTH",
      interval_count: String(plan.interval_count ?? 1),

      total_billing_cycles:
        plan.total_billing_cycles === null ||
        plan.total_billing_cycles === undefined
          ? ""
          : String(plan.total_billing_cycles),

      is_active: plan.is_active === true,
    });

    setFormInitialized(true);
  }, [data]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    const name = form.name.trim();
    const amount = Number(form.amount);
    const intervalCount = Number(form.interval_count);
    const billingCycles = Number(form.total_billing_cycles);

    if (name.length < 2) {
      newErrors.name =
        "Plan name must contain at least 2 characters.";
    } else if (name.length > 100) {
      newErrors.name =
        "Plan name cannot exceed 100 characters.";
    }

    if (!["CLIENT", "CONSULTANT"].includes(form.plan_for)) {
      newErrors.plan_for = "Select a valid plan audience.";
    }

    if (
      !form.amount ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      newErrors.amount = "Enter a valid amount greater than zero.";
    } else if (!Number.isInteger(amount * 100)) {
      newErrors.amount =
        "Amount can have at most two decimal places.";
    } else if (amount * 100 > Number.MAX_SAFE_INTEGER) {
      newErrors.amount = "Amount is too large.";
    }

    if (!/^[A-Za-z]{3}$/.test(form.currency)) {
      newErrors.currency =
        "Currency must contain exactly three letters.";
    }

    if (
      !["DAY", "WEEK", "MONTH", "YEAR"].includes(
        form.billing_interval
      )
    ) {
      newErrors.billing_interval =
        "Select a valid billing interval.";
    }

    if (
      !Number.isInteger(intervalCount) ||
      intervalCount < 1
    ) {
      newErrors.interval_count =
        "Interval count must be at least 1.";
    }

    if (
      form.total_billing_cycles !== "" &&
      (!Number.isInteger(billingCycles) || billingCycles < 1)
    ) {
      newErrors.total_billing_cycles =
        "Billing cycles must be at least 1 or empty for unlimited.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    const payload = {
      name: form.name.trim(),
      description: form.description.trim() || null,
      plan_for: form.plan_for,
      amount: Math.round(Number(form.amount) * 100),
      currency: form.currency.toUpperCase(),
      billing_interval: form.billing_interval,
      interval_count: Number(form.interval_count),
      total_billing_cycles:
        form.total_billing_cycles === ""
          ? null
          : Number(form.total_billing_cycles),
      is_active: form.is_active,
    };

    try {
      await updatePlanMutation.mutateAsync({
        id,
        payload,
      });

      toast.success("Plan updated successfully.");

      navigate(`/admin/plans/${id}`);
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
        err?.message ||
        "Unable to update plan."
      );
    }
  };

  if (isLoading || !formInitialized) {
    return (
      <div className="plan-form-state">
        Loading plan information...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="plan-form-state plan-form-state--error">
        <p>
          {error?.response?.data?.message ||
            error?.message ||
            "Unable to load plan information."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const plan = extractPlan(data);

  if (!plan || !plan.id) {
    return (
      <div className="plan-form-state">
        Plan not found.
      </div>
    );
  }

  const isSubmitting = updatePlanMutation.isPending;

  return (
    <section className="plan-form-page">
      <div className="plan-form-header">
        <div>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate(`/admin/plans/${id}`)}
          >
            <ArrowLeft size={17} />
            Back to Plan Details
          </button>

          <h1>Edit Plan</h1>

          <p>
            Update subscription plan information and billing settings.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="plan-form">
        {/* Basic Information */}
        <div className="plan-form-section">
          <h2>Basic Information</h2>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">
                Plan Name <span>*</span>
              </label>

              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter plan name"
                maxLength={100}
              />

              {errors.name && (
                <small className="form-error">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="plan_for">
                Plan Audience <span>*</span>
              </label>

              <select
                id="plan_for"
                name="plan_for"
                value={form.plan_for}
                onChange={handleChange}
              >
                <option value="CLIENT">Client</option>
                <option value="CONSULTANT">Consultant</option>
              </select>

              {errors.plan_for && (
                <small className="form-error">
                  {errors.plan_for}
                </small>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">
                Description
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter plan description"
                rows={4}
              />
            </div>
          </div>
        </div>

        {/* Pricing */}
        <div className="plan-form-section">
          <h2>Pricing Information</h2>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="amount">
                Amount (₹) <span>*</span>
              </label>

              <input
                id="amount"
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                placeholder="499.00"
              />

              <small className="form-hint">
                Amount is converted to paise before sending to the backend.
              </small>

              {errors.amount && (
                <small className="form-error">
                  {errors.amount}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="currency">
                Currency <span>*</span>
              </label>

              <input
                id="currency"
                name="currency"
                value={form.currency}
                onChange={handleChange}
                maxLength={3}
              />

              {errors.currency && (
                <small className="form-error">
                  {errors.currency}
                </small>
              )}
            </div>
          </div>
        </div>

        {/* Billing Configuration */}
        <div className="plan-form-section">
          <h2>Billing Configuration</h2>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="billing_interval">
                Billing Interval <span>*</span>
              </label>

              <select
                id="billing_interval"
                name="billing_interval"
                value={form.billing_interval}
                onChange={handleChange}
              >
                <option value="DAY">Daily</option>
                <option value="WEEK">Weekly</option>
                <option value="MONTH">Monthly</option>
                <option value="YEAR">Yearly</option>
              </select>

              {errors.billing_interval && (
                <small className="form-error">
                  {errors.billing_interval}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="interval_count">
                Interval Count <span>*</span>
              </label>

              <input
                id="interval_count"
                name="interval_count"
                type="number"
                min="1"
                step="1"
                value={form.interval_count}
                onChange={handleChange}
              />

              <small className="form-hint">
                Example: 1 month, 3 months, 2 weeks.
              </small>

              {errors.interval_count && (
                <small className="form-error">
                  {errors.interval_count}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="total_billing_cycles">
                Total Billing Cycles
              </label>

              <input
                id="total_billing_cycles"
                name="total_billing_cycles"
                type="number"
                min="1"
                step="1"
                value={form.total_billing_cycles}
                onChange={handleChange}
                placeholder="Leave empty for unlimited"
              />

              <small className="form-hint">
                Leave empty to configure unlimited billing cycles.
              </small>

              {errors.total_billing_cycles && (
                <small className="form-error">
                  {errors.total_billing_cycles}
                </small>
              )}
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="plan-form-section">
          <h2>Plan Status</h2>

          <div className="form-group">
            <label htmlFor="is_active">
              Status
            </label>

            <select
              id="is_active"
              name="is_active"
              value={form.is_active ? "true" : "false"}
              onChange={(event) => {
                setForm((previous) => ({
                  ...previous,
                  is_active: event.target.value === "true",
                }));
              }}
            >
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>

            <small className="form-hint">
              Inactive plans should not be offered for new subscriptions.
            </small>
          </div>
        </div>

        {/* Razorpay Information */}
        <div className="plan-form-section">
          <h2>Razorpay Information</h2>

          <div className="form-grid">
            <div className="form-group">
              <label>Razorpay Plan ID</label>

              <input
                value={plan.razorpay_plan_id || "Not synchronized"}
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Synchronization Status</label>

              <input
                value={plan.razorpay_sync_status || "PENDING"}
                readOnly
              />
            </div>
          </div>

          {plan.razorpay_sync_error && (
            <div className="plan-sync-error">
              <strong>Synchronization Error</strong>
              <p>{plan.razorpay_sync_error}</p>
            </div>
          )}

          <small className="form-hint">
            Razorpay fields are managed by the backend and cannot be edited here.
          </small>
        </div>

        {/* Actions */}
        <div className="plan-form-footer">
          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate(`/admin/plans/${id}`)}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting}
          >
            <Save size={17} />
            {isSubmitting ? "Updating..." : "Save Changes"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditPlanPage;
