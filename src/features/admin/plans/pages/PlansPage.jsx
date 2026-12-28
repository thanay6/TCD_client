import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import { Plus, Eye, Pencil, Trash2, RefreshCw } from "lucide-react";
import "./PlansPage.css";

import {
  usePlans,
  useDeletePlan,
} from "../hooks/usePlans";

const extractPlans = (response) => {
  const data = response?.data ?? response;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.plans)) return data.plans;
  if (Array.isArray(data?.rows)) return data.rows;
  if (Array.isArray(data?.data)) return data.data;

  return [];
};

function PlansPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = usePlans();

  const deleteMutation = useDeletePlan();

  const plans = extractPlans(data);

  const filteredPlans = plans.filter((plan) => {
    const name = String(
      plan.name ?? plan.plan_name ?? ""
    ).toLowerCase();

    return name.includes(search.toLowerCase());
  });

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this plan?"
    );

    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(id);
      toast.success("Plan deleted successfully.");
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
        "Unable to delete plan."
      );
    }
  };

  if (isLoading) {
    return <div className="page-loading">Loading plans...</div>;
  }

  if (isError) {
    return (
      <div className="page-error">
        <p>{error?.message || "Unable to load plans."}</p>
        <button onClick={() => refetch()}>
          <RefreshCw size={16} /> Retry
        </button>
      </div>
    );
  }

  return (
    <section className="admin-plans-page">
      <header className="page-header">
        <div>
          <h1>Plan Management</h1>
          <p>Create, view, update and manage subscription plans.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => navigate("/admin/plans/create")}
        >
          <Plus size={18} />
          Create Plan
        </button>
      </header>

      <div className="plans-toolbar">
        <input
          type="search"
          placeholder="Search plans..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button
          type="button"
          onClick={() => refetch()}
          className="secondary-button"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="plans-table-wrapper">
        <table className="plans-table">
          <thead>
            <tr>
              <th>Plan Name</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Razorpay Plan ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPlans.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">
                  No plans found.
                </td>
              </tr>
            ) : (
              filteredPlans.map((plan) => {
                const id = plan.id ?? plan._id;

                return (
                  <tr key={id}>
                    <td>
                      {plan.name ?? plan.plan_name ?? "—"}
                    </td>

                    <td>
                      {plan.amount ?? plan.price ?? "—"}
                    </td>

                    <td>{plan.currency ?? "INR"}</td>

                    <td>
                      {plan.razorpay_plan_id ??
                        plan.razorpayPlanId ??
                        "—"}
                    </td>

                    <td>
                      <div className="table-actions">
                        <button
                          title="View plan"
                          onClick={() =>
                            navigate(`/admin/plans/${id}`)
                          }
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit plan"
                          onClick={() =>
                            navigate(`/admin/plans/${id}/edit`)
                          }
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Delete plan"
                          disabled={deleteMutation.isPending}
                          onClick={() => handleDelete(id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PlansPage;