
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { ArrowLeft, Save } from "lucide-react";

import { useCreatePlan } from "../hooks/usePlans";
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
};

function CreatePlanPage() {
  const navigate = useNavigate();
  const createPlanMutation = useCreatePlan();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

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

    if (form.name.trim().length < 2) {
      newErrors.name = "Plan name must contain at least 2 characters.";
    }

    if (form.name.trim().length > 100) {
      newErrors.name = "Plan name cannot exceed 100 characters.";
    }

    if (!["CLIENT", "CONSULTANT"].includes(form.plan_for)) {
      newErrors.plan_for = "Please select a valid plan audience.";
    }

    const amount = Number(form.amount);

    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      newErrors.amount = "Enter a valid amount greater than zero.";
    } else if (!Number.isInteger(amount * 100)) {
      newErrors.amount = "Amount can have at most two decimal places.";
    } else if (amount * 100 > Number.MAX_SAFE_INTEGER) {
      newErrors.amount = "Amount is too large.";
    }

    if (!["DAY", "WEEK", "MONTH", "YEAR"].includes(form.billing_interval)) {
      newErrors.billing_interval = "Select a valid billing interval.";
    }

    if (
      !Number.isInteger(Number(form.interval_count)) ||
      Number(form.interval_count) < 1
    ) {
      newErrors.interval_count = "Interval count must be at least 1.";
    }

    if (
      form.total_billing_cycles !== "" &&
      (!Number.isInteger(Number(form.total_billing_cycles)) ||
        Number(form.total_billing_cycles) < 1)
    ) {
      newErrors.total_billing_cycles =
        "Billing cycles must be at least 1, or leave it empty for unlimited.";
    }

    if (!/^[A-Za-z]{3}$/.test(form.currency)) {
      newErrors.currency = "Currency must be a three-letter code.";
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
    };

    try {
      await createPlanMutation.mutateAsync(payload);

      toast.success("Plan created successfully.");
      navigate("/admin/plans");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
        error?.message ||
        "Unable to create plan."
      );
    }
  };

  const isSubmitting = createPlanMutation.isPending;

  return (
    <section className="plan-form-page">
      <div className="plan-form-header">
        <div>
          <button
            type="button"
            className="back-button"
            onClick={() => navigate("/admin/plans")}
          >
            <ArrowLeft size={17} />
            Back to Plans
          </button>

          <h1>Create Plan</h1>
          <p>Configure a new subscription plan for your users.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="plan-form">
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
                placeholder="Example: Consultant Starter"
                maxLength={100}
              />

              {errors.name && (
                <small className="form-error">{errors.name}</small>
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
                <small className="form-error">{errors.plan_for}</small>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what this subscription plan offers..."
                rows={4}
              />
            </div>
          </div>
        </div>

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
                Enter amount in rupees. It will be converted to paise.
              </small>

              {errors.amount && (
                <small className="form-error">{errors.amount}</small>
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
                placeholder="INR"
              />

              {errors.currency && (
                <small className="form-error">{errors.currency}</small>
              )}
            </div>
          </div>
        </div>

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
                Example: 6 means the subscription has six billing cycles.
                Empty means unlimited.
              </small>

              {errors.total_billing_cycles && (
                <small className="form-error">
                  {errors.total_billing_cycles}
                </small>
              )}
            </div>
          </div>
        </div>

        <div className="plan-form-footer">
          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate("/admin/plans")}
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
            {isSubmitting ? "Creating..." : "Create Plan"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePlanPage;
