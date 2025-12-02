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
import { TextField } from "../components/ui/TextField";
import { Button } from "../components/ui/Button";
import { ConfirmModal } from "../components/ui/ConfirmModal";
import { EditDegreeModal } from "../components/modal/EditDegreeModal";
import { AddDegreeModal } from "../components/modal/AddDegreeModal";
import { getAllDegrees, deleteDegree } from "../services/api.service";
import { useToastContext } from "../context/ToastContext";

export const Degrees = () => {
  const [degrees, setDegrees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDegree, setSelectedDegree] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const toast = useToastContext();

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
      setInitialLoading(true);
      try {
        const { data, error } = await getAllDegrees();

        if (error) throw error;

        // Transform data to match UI expectations
        const transformedData = (data || []).map((degree) => ({
          degree_id: degree.id,
          id: degree.id,
          degree_name: degree.name,
          name: degree.name,
          createtime: degree.created_at,
          created_at: degree.created_at,
          updated_at: degree.updated_at,
          sort: degree.sort,
          status: degree.status,
        }));

        setDegrees(transformedData);
      } catch (error) {
        console.error("Error fetching degrees:", error);
        toast.error(error.message || "Failed to fetch degrees");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchDegrees();
  }, [toast]);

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
    setLoading(true);

    try {
      const degreeId = degree.degree_id || degree.id;
      const { error } = await deleteDegree(degreeId);

      if (error) throw error;

      setDegrees(degrees.filter((d) => (d.degree_id || d.id) !== degreeId));
      toast.success("Degree deleted successfully");
      setIsConfirmModalOpen(false);
      setPendingAction(null);
    } catch (error) {
      console.error("Error deleting degree:", error);
      toast.error(error.message || "Failed to delete degree");
    } finally {
      setLoading(false);
    }
  };

  const filteredDegrees = degrees.filter((degree) => {
    const degreeId = degree.degree_id || degree.id || "";
    const degreeName = degree.degree_name || degree.name || "";
    const matchesSearch =
      degreeId.toString().includes(searchTerm) ||
      degreeName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (initialLoading) {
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
            loading={initialLoading}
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
          // Transform the new degree to match UI format
          const transformedDegree = {
            degree_id: newDegree.id,
            id: newDegree.id,
            degree_name: newDegree.name,
            name: newDegree.name,
            createtime: newDegree.created_at,
            created_at: newDegree.created_at,
            updated_at: newDegree.updated_at,
            sort: newDegree.sort,
            status: newDegree.status,
          };
          setDegrees([...degrees, transformedDegree]);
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
          // Transform the updated degree to match UI format
          const transformedDegree = {
            degree_id: updatedDegree.id || updatedDegree.degree_id,
            id: updatedDegree.id || updatedDegree.degree_id,
            degree_name: updatedDegree.name || updatedDegree.degree_name,
            name: updatedDegree.name || updatedDegree.degree_name,
            createtime: updatedDegree.created_at,
            created_at: updatedDegree.created_at,
            updated_at: updatedDegree.updated_at,
            sort: updatedDegree.sort,
            status: updatedDegree.status,
          };
          setDegrees(
            degrees.map((d) =>
              (d.degree_id || d.id) === (transformedDegree.degree_id || transformedDegree.id)
                ? transformedDegree
                : d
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
        message={`Are you sure you want to delete degree "${pendingAction?.degree?.degree_name || pendingAction?.degree?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={loading}
      />
    </div>
  );
};
