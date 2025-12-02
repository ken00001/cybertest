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
import { EditSchoolModal } from "../components/modal/EditSchoolModal";
import { AddSchoolModal } from "../components/modal/AddSchoolModal";
import { getAllSchools, deleteSchool } from "../services/api.service";
import { useToastContext } from "../context/ToastContext";

export const Schools = () => {
  const [schools, setSchools] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchool, setSelectedSchool] = useState(null);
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
      setInitialLoading(true);
      try {
        const { data, error } = await getAllSchools();

        if (error) throw error;

        // Transform data to match UI expectations
        const transformedData = (data || []).map((school) => ({
          school_id: school.id,
          id: school.id,
          school_name: school.name,
          name: school.name,
          create_time: school.created_at,
          created_at: school.created_at,
          updated_at: school.updated_at,
          sort: school.sort,
          status: school.status,
        }));

        setSchools(transformedData);
      } catch (error) {
        console.error("Error fetching schools:", error);
        toast.error(error.message || "Failed to fetch schools");
      } finally {
        setInitialLoading(false);
      }
    };

    fetchSchools();
  }, [toast]);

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
    setLoading(true);

    try {
      const schoolId = school.school_id || school.id;
      const { error } = await deleteSchool(schoolId);

      if (error) throw error;

      setSchools(schools.filter((s) => (s.school_id || s.id) !== schoolId));
      toast.success("School deleted successfully");
      setIsConfirmModalOpen(false);
      setPendingAction(null);
    } catch (error) {
      console.error("Error deleting school:", error);
      toast.error(error.message || "Failed to delete school");
    } finally {
      setLoading(false);
    }
  };

  const filteredSchools = schools.filter((school) => {
    const schoolId = school.school_id || school.id || "";
    const schoolName = school.school_name || school.name || "";
    const matchesSearch =
      schoolId.toString().includes(searchTerm) ||
      schoolName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  if (initialLoading) {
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
        <Button onClick={handleAddSchool}>Add School</Button>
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
            loading={initialLoading}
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
          // Transform the new school to match UI format
          const transformedSchool = {
            school_id: newSchool.id,
            id: newSchool.id,
            school_name: newSchool.name,
            name: newSchool.name,
            create_time: newSchool.created_at,
            created_at: newSchool.created_at,
            updated_at: newSchool.updated_at,
            sort: newSchool.sort,
            status: newSchool.status,
          };
          setSchools([...schools, transformedSchool]);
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
          // Transform the updated school to match UI format
          const transformedSchool = {
            school_id: updatedSchool.id || updatedSchool.school_id,
            id: updatedSchool.id || updatedSchool.school_id,
            school_name: updatedSchool.name || updatedSchool.school_name,
            name: updatedSchool.name || updatedSchool.school_name,
            create_time: updatedSchool.created_at,
            created_at: updatedSchool.created_at,
            updated_at: updatedSchool.updated_at,
            sort: updatedSchool.sort,
            status: updatedSchool.status,
          };
          setSchools(
            schools.map((s) =>
              (s.school_id || s.id) === (transformedSchool.school_id || transformedSchool.id)
                ? transformedSchool
                : s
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
        message={`Are you sure you want to delete school "${pendingAction?.school?.school_name || pendingAction?.school?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={loading}
      />
    </div>
  );
};
