import React, { useState, useEffect } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { TextField } from "../ui/TextField";
import { GraduationCap } from "lucide-react";
import { updateDegree } from "../../services/api.service";
import { useToastContext } from "../../context/ToastContext";

const EditDegreeModal = ({ isOpen, onClose, degree, onSave }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [degreeName, setDegreeName] = useState("");
  const [error, setError] = useState("");
  const toast = useToastContext();

  useEffect(() => {
    if (degree && isOpen) {
      setDegreeName(degree.degree_name || degree.name || "");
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
      const degreeId = degree.degree_id || degree.id;
      const { data, error: apiError } = await updateDegree(degreeId, {
        name: degreeName.trim(),
        updated_at: new Date().toISOString(),
      });

      if (apiError) throw apiError;

      toast.success("Degree updated successfully");
      onSave(data);
      onClose();
    } catch (err) {
      console.error("Error updating degree:", err);
      setError(err.message || "Failed to update degree");
      toast.error(err.message || "Failed to update degree");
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
        <div className="flex justify-end space-x-3 pt-4">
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
