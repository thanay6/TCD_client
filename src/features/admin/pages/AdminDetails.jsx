
import { useNavigate, useParams } from "react-router-dom";
import { Pencil, ArrowLeft } from "lucide-react";

import { useAdmin } from "../hooks/useAdmins";
import "./Admin.css";

const AdminDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: response, isLoading, isError } = useAdmin(id);

  const admin =
    response?.data?.admin ??
    response?.data ??
    null;

  if (isLoading) {
    return <div className="admin-page">Loading admin details...</div>;
  }

  if (isError || !admin) {
    return <div className="admin-page">Unable to find this admin.</div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Admin Details</h2>
          <p>View administrator account information.</p>
        </div>

        <div className="admin-header-actions">
          <button
            className="admin-secondary-button"
            onClick={() => navigate("/admin/admin")}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button
            className="admin-primary-button"
            onClick={() => navigate(`/admin/admin/${id}/edit`)}
          >
            <Pencil size={17} />
            Edit Admin
          </button>
        </div>
      </div>

      <div className="admin-details-card">
        <div className="admin-detail-row">
          <span>Admin ID</span>
          <strong>{admin.id}</strong>
        </div>

        <div className="admin-detail-row">
          <span>Name</span>
          <strong>{admin.name || "-"}</strong>
        </div>

        <div className="admin-detail-row">
          <span>Email</span>
          <strong>{admin.email || "-"}</strong>
        </div>

        <div className="admin-detail-row">
          <span>Role</span>
          <strong>{admin.role || "ADMIN"}</strong>
        </div>

        <div className="admin-detail-row">
          <span>Status</span>
          <strong>{admin.status || "-"}</strong>
        </div>

        <div className="admin-detail-row">
          <span>Created At</span>
          <strong>
            {admin.createdAt
              ? new Date(admin.createdAt).toLocaleString()
              : "-"}
          </strong>
        </div>

        <div className="admin-detail-row">
          <span>Updated At</span>
          <strong>
            {admin.updatedAt
              ? new Date(admin.updatedAt).toLocaleString()
              : "-"}
          </strong>
        </div>
      </div>
    </div>
  );
};

export default AdminDetails;
