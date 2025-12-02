import React, { useState, useEffect } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { TextField } from "../ui/TextField";
import { School } from "lucide-react";
import { insertSchool } from "../../services/api.service";
import { useToastContext } from "../../context/ToastContext";

const AddSchoolModal = ({ isOpen, onClose, onSave }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [schoolName, setSchoolName] = useState("");
  const [error, setError] = useState("");
  const toast = useToastContext();

  useEffect(() => {
    if (isOpen) {
      setSchoolName("");
      setError("");
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!schoolName.trim()) {
      setError("School name is required");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const { data, error } = await insertSchool({
        name: schoolName.trim(),
        status: "pending",
        sort: 0,
      });

      if (error) throw error;

      toast.success("School created successfully");
      onSave(data);
      onClose();
    } catch (err) {
      console.error("Error creating school:", err);
      setError(err.message || "Failed to create school");
      toast.error(err.message || "Failed to create school");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New School" size="md">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* School Name */}
        <TextField
          id="school_name"
          name="school_name"
          type="text"
          label="School Name"
          required
          value={schoolName}
          onChange={(e) => setSchoolName(e.target.value)}
          icon={School}
          placeholder="Enter school name"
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
                Creating...
              </div>
            ) : (
              "Create School"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export { AddSchoolModal };
