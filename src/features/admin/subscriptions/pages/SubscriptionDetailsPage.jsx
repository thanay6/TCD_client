import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useSubscriptionDetails } from "../hooks/useSubscriptions";
import "./SubscriptionDetailsPage.css";

const SubscriptionDetailsPage = () => {
  const { subscriptionId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } =
    useSubscriptionDetails(subscriptionId);

  const subscription = data?.data;

  if (isLoading) {
    return <div>Loading subscription details...</div>;
  }

  if (isError || !subscription) {
    return <div>Unable to load subscription details.</div>;
  }

  const details = [
    ["Subscription ID", subscription.id],
    ["Plan", subscription.plan?.name || subscription.plan_name],
    ["Status", subscription.status],
    ["Created At", subscription.created_at],
    ["Updated At", subscription.updated_at],
    ["Razorpay Subscription ID", subscription.razorpay_subscription_id],
  ];

  return (
    <div className="subscription-details-page">
      <button onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        Back
      </button>

      <h1>Subscription Details</h1>

      <div className="details-card">
        {details.map(([label, value]) => (
          <div className="detail-row" key={label}>
            <strong>{label}</strong>
            <span>{value ? String(value) : "-"}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionDetailsPage;