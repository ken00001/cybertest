import React, { useState, useEffect } from "react";
import { Modal } from "../components/common/Modal";
import { Button } from "../components/common/Button";
import { TextField } from "../components/common/TextField";
import { GraduationCap } from "lucide-react";
import { useApi } from "../hooks/useApi";
import apiService from "../services/api";

const EditDegreeModal = ({ isOpen, onClose, degree, onSave }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [degreeName, setDegreeName] = useState("");
  const [error, setError] = useState("");
  const { execute } = useApi();

  useEffect(() => {
    if (degree && isOpen) {
      setDegreeName(degree.degree_name || "");
      setError("");
    }
  }, [degree, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!degreeName.trim()) {
      setError("Degree name is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      await execute(
        () => apiService.editDegree(degree.degree_id, { degree_name: degreeName }),
        {
          showLoading: true,
          showSuccess: true,
          showError: true,
          successMessage: "Degree updated successfully",
          onSuccess: (response) => {
            onSave({ ...degree, degree_name: degreeName });
            onClose();
          },
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!degree) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Degree" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Degree Name */}
        <TextField
          id="degree_name"
          name="degree_name"
          type="text"
          label="Degree Name"
          required
          value={degreeName}
          onChange={(e) => setDegreeName(e.target.value)}
          icon={GraduationCap}
          placeholder="Enter degree name"
          error={error}
        />

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                Saving...
              </div>
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { EditDegreeModal };
