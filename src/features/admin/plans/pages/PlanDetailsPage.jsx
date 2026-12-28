
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  CheckCircle2,
  XCircle,
  CreditCard,
  CalendarDays,
  RefreshCw,
  Hash,
  UserRound,
} from "lucide-react";

import { usePlanDetails } from "../hooks/usePlans";
import "./PlanDetailsPage.css";

const extractPlan = (response) => {
  return response?.data?.data ?? response?.data ?? response;
};

const formatAmount = (amount, currency = "INR") => {
  const value = Number(amount);

  if (!Number.isFinite(value)) return "Not available";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(value / 100);
};

const formatDate = (date) => {
  if (!date) return "Not available";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not available";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatInterval = (interval, count) => {
  const labels = {
    DAY: count === 1 ? "Day" : "Days",
    WEEK: count === 1 ? "Week" : "Weeks",
    MONTH: count === 1 ? "Month" : "Months",
    YEAR: count === 1 ? "Year" : "Years",
  };

  return `Every ${count} ${labels[interval] || interval}`;
};

function DetailItem({ label, value, icon: Icon }) {
  return (
    <div className="plan-detail-item">
      <div className="plan-detail-item__icon">
        <Icon size={18} />
      </div>

      <div>
        <span className="plan-detail-item__label">{label}</span>
        <strong className="plan-detail-item__value">
          {value ?? "Not available"}
        </strong>
      </div>
    </div>
  );
}

function PlanDetailsPage() {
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

  if (isLoading) {
    return (
      <div className="plan-details-state">
        Loading plan details...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="plan-details-state plan-details-error">
        <p>
          {error?.response?.data?.message ||
            error?.message ||
            "Unable to load plan details."}
        </p>

        <button onClick={() => refetch()}>
          <RefreshCw size={16} />
          Retry
        </button>
      </div>
    );
  }

  const plan = extractPlan(data);

  if (!plan || !plan.id) {
    return (
      <div className="plan-details-state">
        Plan not found.
      </div>
    );
  }

  const isActive = plan.is_active === true;

  const syncStatus = String(
    plan.razorpay_sync_status || "PENDING"
  ).toUpperCase();

  const syncClass = {
    SUCCESS: "success",
    FAILED: "failed",
    PENDING: "pending",
  }[syncStatus] || "pending";

  return (
    <section className="plan-details-page">

      {/* Page Header */}
      <header className="plan-details-header">
        <div>
          <button
            type="button"
            className="plan-back-button"
            onClick={() => navigate("/admin/plans")}
          >
            <ArrowLeft size={17} />
            Back to Plans
          </button>

          <h1>Plan Details</h1>

          <p>View complete subscription plan information.</p>
        </div>

        <div className="plan-header-actions">
          <button
            type="button"
            className="plan-refresh-button"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            type="button"
            className="plan-edit-button"
            onClick={() => navigate(`/admin/plans/${plan.id}/edit`)}
          >
            <Pencil size={16} />
            Edit Plan
          </button>
        </div>
      </header>

      {/* Plan Overview */}
      <div className="plan-overview-card">
        <div className="plan-overview-main">
          <div className="plan-overview-icon">
            <CreditCard size={25} />
          </div>

          <div>
            <h2>{plan.name}</h2>

            <p>
              {plan.description || "No description provided."}
            </p>

            <span className="plan-id">
              Plan ID: #{plan.id}
            </span>
          </div>
        </div>

        <div className="plan-status-group">
          <span
            className={`plan-status ${
              isActive ? "active" : "inactive"
            }`}
          >
            {isActive ? (
              <CheckCircle2 size={15} />
            ) : (
              <XCircle size={15} />
            )}

            {isActive ? "Active" : "Inactive"}
          </span>

          <span className={`sync-status ${syncClass}`}>
            Razorpay: {syncStatus}
          </span>
        </div>
      </div>

      {/* Pricing and Billing */}
      <div className="plan-details-grid">

        <div className="plan-info-card">
          <h3>Pricing Information</h3>

          <div className="plan-price-display">
            <span>Plan Amount</span>

            <strong>
              {formatAmount(plan.amount, plan.currency)}
            </strong>

            <small>
              {plan.currency} · Amount stored in paise
            </small>
          </div>

          <div className="plan-info-divider" />

          <DetailItem
            label="Currency"
            value={plan.currency}
            icon={CreditCard}
          />

          <DetailItem
            label="Plan Audience"
            value={plan.plan_for}
            icon={UserRound}
          />
        </div>

        <div className="plan-info-card">
          <h3>Billing Configuration</h3>

          <div className="plan-price-display">
            <span>Billing Frequency</span>

            <strong className="billing-frequency">
              {formatInterval(
                plan.billing_interval,
                plan.interval_count
              )}
            </strong>

            <small>
              {plan.total_billing_cycles
                ? `${plan.total_billing_cycles} total billing cycles`
                : "Unlimited billing cycles"}
            </small>
          </div>

          <div className="plan-info-divider" />

          <DetailItem
            label="Billing Interval"
            value={plan.billing_interval}
            icon={CalendarDays}
          />

          <DetailItem
            label="Interval Count"
            value={plan.interval_count}
            icon={Hash}
          />

          <DetailItem
            label="Total Billing Cycles"
            value={
              plan.total_billing_cycles ?? "Unlimited"
            }
            icon={RefreshCw}
          />
        </div>

      </div>

      {/* Razorpay Information */}
      <div className="plan-info-card plan-razorpay-card">
        <h3>Razorpay Integration</h3>

        <div className="plan-detail-grid">
          <DetailItem
            label="Razorpay Plan ID"
            value={plan.razorpay_plan_id || "Not synchronized"}
            icon={CreditCard}
          />

          <DetailItem
            label="Synchronization Status"
            value={syncStatus}
            icon={RefreshCw}
          />
        </div>

        {plan.razorpay_sync_error && (
          <div className="razorpay-error">
            <strong>Synchronization Error</strong>
            <p>{plan.razorpay_sync_error}</p>
          </div>
        )}
      </div>

      {/* Record Information */}
      <div className="plan-info-card plan-record-card">
        <h3>Record Information</h3>

        <div className="plan-detail-grid">
          <DetailItem
            label="Created At"
            value={formatDate(plan.created_at)}
            icon={CalendarDays}
          />

          <DetailItem
            label="Last Updated"
            value={formatDate(plan.updated_at)}
            icon={RefreshCw}
          />
        </div>
      </div>

    </section>
  );
}

export default PlanDetailsPage;
