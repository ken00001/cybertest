import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card";
import { InlineLoader } from "../components/ui/Loader";
import { DataTable } from "../components/ui/DataTable";
import { Badge } from "../components/ui/Badge";
import { Select } from "../components/ui/Select";
import { TextField } from "../components/ui/TextField";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { UserDetailsModal } from "../components/modal/UserDetailsModal";
import { getStudents, updateStudentStatus } from "../services/api.service";
import { useToastContext } from "../context/ToastContext";

export const Users = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserDetailsModalOpen, setIsUserDetailsModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toggleLoading, setToggleLoading] = useState(false);
  const toast = useToastContext();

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
      key: "status",
      header: "Status",
      render: (value) => {
        const isActive = value === "active" || value === "Active";
        return (
          <Badge variant={isActive ? "success" : "secondary"}>
            {isActive ? "Active" : value || "Inactive"}
          </Badge>
        );
      },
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
      setLoading(true);
      try {
        const { data, error } = await getStudents();

        if (error) throw error;

        // Transform data to match UI expectations
        const transformedData = (data || []).map((student) => ({
          user_id: student.id,
          id: student.id,
          email: student.email,
          status: student.status || "inactive", // Default to "inactive" if not set
          createtime: student.created_at,
          created_at: student.created_at,
          update_at: student.update_at,
          school_id: student.school_id,
          degree_id: student.degree_id,
          class_year: student.class_year,
          role: student.role,
        }));

        setUsers(transformedData);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast.error(error.message || "Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [toast]);

  const handleToggleStatus = (user, newStatus) => {
    setPendingAction({ user, newStatus });
    setIsConfirmModalOpen(true);
  };

  const handleConfirmToggle = async () => {
    if (!pendingAction) return;

    const { user, newStatus } = pendingAction;
    setToggleLoading(true);

    try {
      const { data, error } = await updateStudentStatus(
        user.user_id || user.id,
        newStatus
      );

      if (error) throw error;

      // Update local state
      setUsers(
        users.map((u) =>
          u.user_id === user.user_id || u.id === user.id
            ? { ...u, status: newStatus }
            : u
        )
      );

      toast.success(
        `User ${newStatus === "active" ? "activated" : "deactivated"} successfully`
      );
      setIsConfirmModalOpen(false);
      setPendingAction(null);
    } catch (error) {
      console.error("Error updating user status:", error);
      toast.error(error.message || "Failed to update user status");
    } finally {
      setToggleLoading(false);
    }
  };

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setIsUserDetailsModalOpen(true);
  };

  const filteredUsers = users.filter((user) => {
    const userId = user.user_id || user.id || "";
    const matchesSearch =
      userId.toString().includes(searchTerm) ||
      (user.email || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && (user.status === "active" || user.status === "Active")) ||
      (filterStatus === "inactive" && (user.status === "inactive" || user.status === "Inactive" || !user.status));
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
            ? pendingAction.newStatus === "active"
              ? "Activate User"
              : "Deactivate User"
            : "Confirm Action"
        }
        message={
          pendingAction
            ? `Are you sure you want to ${
                pendingAction.newStatus === "active" ? "activate" : "deactivate"
              } user ${pendingAction.user.email}?`
            : "Are you sure you want to perform this action?"
        }
        confirmText={
          pendingAction
            ? pendingAction.newStatus === "active"
              ? "Activate"
              : "Deactivate"
            : "Confirm"
        }
        type={
          pendingAction && pendingAction.newStatus === "inactive" ? "warning" : "success"
        }
        loading={toggleLoading}
      />
    </div>
  );
};
