import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/common/Card";
import { InlineLoader } from "../components/common/Loader";
import { DataTable } from "../components/common/DataTable";
import { Badge } from "../components/common/Badge";
import { Select } from "../components/common/Select";
import { TextField } from "../components/common/TextField";
import { ConfirmModal } from "../components/common/ConfirmModal";
import { UserDetailsModal } from "./UserDetailsModal";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserDetailsModalOpen, setIsUserDetailsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const { execute, loading } = useApi();

  // Define table columns
  const columns = [
    {
      key: "user_id",
      header: "User ID",
    },
    {
      key: "email",
      header: "Email",
    },
    {
      key: "active_flag",
      header: "Status",
      render: (value) => (
        <Badge variant={value === 1 ? "success" : "secondary"}>
          {value === 1 ? "Active" : "Inactive"}
        </Badge>
      ),
    },
    {
      key: "createtime",
      header: "Created Date & Time",
      render: (value) => {
        if (!value) return <span className="text-sm text-gray-500">N/A</span>;

        const date = new Date(value);
        const dateStr = date.toLocaleDateString();
        const timeStr = date.toLocaleTimeString();

        return (
          <div className="text-sm">
            <div className="font-medium text-gray-900">{dateStr}</div>
            <div className="text-gray-500">{timeStr}</div>
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    const fetchUsers = async () => {
      await execute(() => apiService.getUsers(), {
        showLoading: false,
        showError: true,
        onSuccess: (response) => {
          // Use the raw API response data
          setUsers(response.data || []);
        },
      });
    };

    fetchUsers();
  }, [execute]);

  const handleToggleStatus = (user, newStatus) => {
    setPendingAction({ user, newStatus });
    setIsConfirmModalOpen(true);
  };

  const handleConfirmToggle = async () => {
    if (!pendingAction) return;

    const { user, newStatus } = pendingAction;

    await execute(
      () => apiService.activateDeactivateUser(user.user_id, newStatus),
      {
        showLoading: true,
        showSuccess: true,
        showError: true,
        successMessage: `User ${
          newStatus === 1 ? "activated" : "deactivated"
        } successfully`,
        onSuccess: () => {
          setUsers(
            users.map((u) =>
              u.user_id === user.user_id ? { ...u, active_flag: newStatus } : u
            )
          );
        },
      }
    );
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setIsUserDetailsModalOpen(true);
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      (user.user_id || "").toString().includes(searchTerm) ||
      (user.email || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && user.active_flag === 1) ||
      (filterStatus === "inactive" && user.active_flag === 0);
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <InlineLoader text="Loading users..." />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Users</h1>
          <p className="text-secondary-600 mt-1">
            Manage and monitor user accounts
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <TextField
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                iconPosition="left"
              />
            </div>
            <div className="w-full md:w-48">
              <Select
                value={filterStatus}
                onChange={(value) => setFilterStatus(value)}
                placeholder="All Status"
                options={[
                  { value: "all", label: "All Status" },
                  { value: "active", label: "Active" },
                  { value: "inactive", label: "Inactive" },
                ]}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            <span>User List ({filteredUsers.length} users)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredUsers}
            columns={columns}
            loading={loading && users.length === 0}
            onView={handleViewUser}
            onToggle={handleToggleStatus}
            pagination={true}
            pageSize={10}
            showPageSizeOptions={true}
          />
        </CardContent>
      </Card>

      {/* User Details Modal */}
      <UserDetailsModal
        isOpen={isUserDetailsModalOpen}
        onClose={() => {
          setIsUserDetailsModalOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setPendingAction(null);
        }}
        onConfirm={handleConfirmToggle}
        title={
          pendingAction
            ? pendingAction.newStatus === 1
              ? "Activate User"
              : "Deactivate User"
            : "Confirm Action"
        }
        message={
          pendingAction
            ? `Are you sure you want to ${
                pendingAction.newStatus === 1 ? "activate" : "deactivate"
              } user ${pendingAction.user.email}?`
            : "Are you sure you want to perform this action?"
        }
        confirmText={
          pendingAction
            ? pendingAction.newStatus === 1
              ? "Activate"
              : "Deactivate"
            : "Confirm"
        }
        type={
          pendingAction && pendingAction.newStatus === 0 ? "warning" : "success"
        }
        loading={loading}
      />
    </div>
  );
};
