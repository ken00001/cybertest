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
import { TextField } from "../components/common/TextField";
import { Button } from "../components/common/Button";
import { ConfirmModal } from "../components/common/ConfirmModal";
import { EditSchoolModal } from "./EditSchoolModal";
import { AddSchoolModal } from "./AddSchoolModal";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Schools = () => {
  const [schools, setSchools] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const { execute, loading } = useApi();

  // Define table columns
  const columns = [
    {
      key: "school_id",
      header: "School ID",
    },
    {
      key: "school_name",
      header: "School Name",
    },
    {
      key: "create_time",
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
    const fetchSchools = async () => {
      await execute(() => apiService.getSchools(), {
        showLoading: false,
        showError: true,
        onSuccess: (response) => {
          // Use the raw API response data
          setSchools(response.data || []);
        },
      });
    };

    fetchSchools();
  }, [execute]);

  const handleAddSchool = () => {
    setIsAddModalOpen(true);
  };

  const handleEditSchool = (school) => {
    setSelectedSchool(school);
    setIsEditModalOpen(true);
  };

  const handleDeleteSchool = (school) => {
    setPendingAction({ school, action: "delete" });
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!pendingAction) return;

    const { school } = pendingAction;

    await execute(() => apiService.deleteSchool(school.school_id), {
      showLoading: true,
      showSuccess: true,
      showError: true,
      successMessage: "School deleted successfully",
      onSuccess: () => {
        setSchools(schools.filter((s) => s.school_id !== school.school_id));
      },
    });
  };

  const filteredSchools = schools.filter((school) => {
    const matchesSearch =
      (school.school_id || "").toString().includes(searchTerm) ||
      (school.school_name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return <InlineLoader text="Loading schools..." />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Schools</h1>
          <p className="text-secondary-600 mt-1">
            Manage and monitor school accounts
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {schools.length}
            </div>
            <div className="text-sm text-gray-500">Total Schools</div>
          </div>
          <Button onClick={handleAddSchool}>Add School</Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <TextField
                type="text"
                placeholder="Search schools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                iconPosition="left"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schools Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            <span>School List ({filteredSchools.length} schools)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredSchools}
            columns={columns}
            loading={loading && schools.length === 0}
            onEdit={handleEditSchool}
            onDelete={handleDeleteSchool}
            pagination={true}
            pageSize={10}
            showPageSizeOptions={true}
          />
        </CardContent>
      </Card>

      {/* Add School Modal */}
      <AddSchoolModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
        }}
        onSave={(newSchool) => {
          setSchools([...schools, newSchool]);
        }}
      />

      {/* Edit School Modal */}
      <EditSchoolModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedSchool(null);
        }}
        school={selectedSchool}
        onSave={(updatedSchool) => {
          setSchools(
            schools.map((s) =>
              s.school_id === updatedSchool.school_id ? updatedSchool : s
            )
          );
        }}
      />

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={isConfirmModalOpen}
        onClose={() => {
          setIsConfirmModalOpen(false);
          setPendingAction(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete School"
        message={`Are you sure you want to delete school "${pendingAction?.school?.school_name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={loading}
      />
    </div>
  );
};
