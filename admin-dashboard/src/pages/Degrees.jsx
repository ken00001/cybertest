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
import { EditDegreeModal } from "./EditDegreeModal";
import { AddDegreeModal } from "./AddDegreeModal";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

export const Degrees = () => {
  const [degrees, setDegrees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDegree, setSelectedDegree] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const { execute, loading } = useApi();

  // Define table columns
  const columns = [
    {
      key: "degree_id",
      header: "Degree ID",
    },
    {
      key: "degree_name",
      header: "Degree Name",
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
    const fetchDegrees = async () => {
      await execute(() => apiService.getDegrees(), {
        showLoading: false,
        showError: true,
        onSuccess: (response) => {
          setDegrees(response.data || []);
        },
      });
    };

    fetchDegrees();
  }, [execute]);

  const handleAddDegree = () => {
    setIsAddModalOpen(true);
  };

  const handleEditDegree = (degree) => {
    setSelectedDegree(degree);
    setIsEditModalOpen(true);
  };

  const handleDeleteDegree = (degree) => {
    setPendingAction({ degree, action: "delete" });
    setIsConfirmModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!pendingAction) return;

    const { degree } = pendingAction;

    await execute(() => apiService.deleteDegree(degree.degree_id), {
      showLoading: true,
      showSuccess: true,
      showError: true,
      successMessage: "Degree deleted successfully",
      onSuccess: () => {
        setDegrees(degrees.filter((d) => d.degree_id !== degree.degree_id));
      },
    });
    setIsConfirmModalOpen(false);
    setPendingAction(null);
  };

  const filteredDegrees = degrees.filter((degree) => {
    const matchesSearch =
      (degree.degree_id || "").toString().includes(searchTerm) ||
      (degree.degree_name || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return <InlineLoader text="Loading degrees..." />;
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-secondary-900">Degrees</h1>
          <p className="text-secondary-600 mt-1">
            Manage and monitor degree programs
          </p>
        </div>
        <Button onClick={handleAddDegree}>Add Degree</Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <TextField
                type="text"
                placeholder="Search degrees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={Search}
                iconPosition="left"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Degrees Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            <span>Degree List ({filteredDegrees.length} degrees)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={filteredDegrees}
            columns={columns}
            loading={loading && degrees.length === 0}
            onEdit={handleEditDegree}
            onDelete={handleDeleteDegree}
            pagination={true}
            pageSize={10}
            showPageSizeOptions={true}
          />
        </CardContent>
      </Card>

      {/* Add Degree Modal */}
      <AddDegreeModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
        }}
        onSave={(newDegree) => {
          setDegrees([...degrees, newDegree]);
        }}
      />

      {/* Edit Degree Modal */}
      <EditDegreeModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedDegree(null);
        }}
        degree={selectedDegree}
        onSave={(updatedDegree) => {
          setDegrees(
            degrees.map((d) =>
              d.degree_id === updatedDegree.degree_id ? updatedDegree : d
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
        title="Delete Degree"
        message={`Are you sure you want to delete degree "${pendingAction?.degree?.degree_name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={loading}
      />
    </div>
  );
};
