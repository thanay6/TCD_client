
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, Eye, Pencil, Power } from "lucide-react";
import toast from "react-hot-toast";

import DataTable from "../../../components/common/DataTable";
import { useAdmins, useUpdateAdminStatus } from "../hooks/useAdmins";
import "./Admin.css";

const AdminList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const { data: response, isLoading, isError, error } = useAdmins();

  const statusMutation = useUpdateAdminStatus();

  const adminList = useMemo(() => {
    const admins =
      response?.data?.admins ??
      response?.data?.rows ??
      response?.data ??
      [];

    return Array.isArray(admins) ? admins : [];
  }, [response]);

  const filteredAdmins = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return adminList;

    return adminList.filter((admin) =>
      [admin.name, admin.email]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(value))
    );
  }, [adminList, search]);

  const handleStatusChange = async (admin) => {
    const nextStatus =
      String(admin.status).toUpperCase() === "ACTIVE"
        ? "INACTIVE"
        : "ACTIVE";

    if (!window.confirm(`Change this admin status to ${nextStatus}?`)) {
      return;
    }

    try {
      await statusMutation.mutateAsync({
        id: admin.id,
        status: nextStatus,
      });

      toast.success("Admin status updated successfully");
    } catch (err) {
      toast.error(
        err?.response?.data?.message || "Unable to update admin status"
      );
    }
  };

  const columns = [
    {
      key: "name",
      title: "Name",
      render: (admin) => (
        <div className="admin-name">
          <span className="admin-avatar">
            {String(admin.name || admin.email || "?")
              .charAt(0)}
          </span>
          <span>{admin.name || "-"}</span>
        </div>
      ),
    },
    {
      key: "email",
      title: "Email",
    },
    {
      key: "status",
      title: "Status",
      render: (admin) => (
        <span
          className={`admin-status ${
            String(admin.status).toUpperCase() === "ACTIVE"
              ? "active"
              : "inactive"
          }`}
        >
          {admin.status || "Unknown"}
        </span>
      ),
    },
    {
      key: "createdAt",
      title: "Created",
      render: (admin) =>
        admin.createdAt
          ? new Date(admin.createdAt).toLocaleDateString()
          : "-",
    },
    {
      key: "actions",
      title: "Actions",
      render: (admin) => (
        <div className="admin-actions">
          <button
            title="View"
            aria-label={`View ${admin.name || "admin"}`}
            onClick={() => navigate(`/admin/admin/${admin.id}`)}
          >
            <Eye size={17} />
          </button>

          <button
            title="Edit"
            aria-label={`Edit ${admin.name || "admin"}`}
            onClick={() =>
              navigate(`/admin/admin/${admin.id}/edit`)
            }
          >
            <Pencil size={17} />
          </button>

          <button
            title="Change status"
            aria-label={`Change status for ${admin.name || "admin"}`}
            disabled={statusMutation.isPending}
            onClick={() => handleStatusChange(admin)}
          >
            <Power size={17} />
          </button>
        </div>
      ),
    },
  ];

  if (isError) {
    return (
      <div className="admin-page">
        <p className="admin-error">
          {error?.response?.data?.message || "Failed to load admins."}
        </p>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Admins</h2>
          <p>Manage administrator accounts and permissions.</p>
        </div>

        <button
          className="admin-primary-button"
          onClick={() => navigate("/admin/admin/create")}
        >
          <Plus size={18} />
          Create Admin
        </button>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <span className="admin-count">
          Total: {filteredAdmins.length}
        </span>
      </div>

      <DataTable
        columns={columns}
        data={filteredAdmins}
        loading={isLoading}
        rowKey="id"
        emptyMessage="No administrators found."
      />
    </div>
  );
};

export default AdminList;
