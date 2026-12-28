import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Eye, RefreshCw } from "lucide-react";
import "./SubscriptionsPage.css";
import { useSubscriptions } from "../hooks/useSubscriptions";

const SubscriptionsPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch } = useSubscriptions({
    page,
    limit: 10,
  });

  const subscriptions = data?.data?.subscriptions || [];
  const pagination = data?.data?.pagination;

  const getSubscriptionId = (subscription) =>
    subscription?.subscription_id ??
    subscription?.id ??
    subscription?._id;

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  if (isLoading) {
    return <div>Loading subscriptions...</div>;
  }

  if (isError) {
    return (
      <div>
        <p>Unable to load subscriptions.</p>
        <button onClick={() => refetch()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="subscriptions-page">
      <div className="page-header">
        <div>
          <h1>Subscriptions</h1>
          <p>Monitor client and consultant subscriptions.</p>
        </div>

        <button onClick={() => refetch()}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Subscription ID</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {subscriptions.length === 0 ? (
              <tr>
                <td colSpan="5">No subscriptions found.</td>
              </tr>
            ) : (
              subscriptions.map((subscription, index) => {
                const subscriptionId =
                  getSubscriptionId(subscription);

                return (
                  <tr key={subscriptionId ?? index}>
                    <td>
                      {subscription.razorpay_subscription_id || "-"}
                    </td>

                    <td>
                      {subscription.plan?.name ||
                        subscription.plan_name ||
                        "-"}
                    </td>

                    <td>
                      {subscription.status || "-"}
                    </td>

                    <td>{formatDate(subscription.created_at)}</td>

                    <td>
                      <button
                        title="View details"
                        disabled={!subscriptionId}
                        onClick={() =>
                          navigate(
                            `/admin/subscriptions/${subscriptionId}`
                          )
                        }
                      >
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pagination && (
        <div className="pagination">
          <button
            disabled={page <= 1}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>

          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <button
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SubscriptionsPage;