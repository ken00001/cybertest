import React, { useState, useEffect } from "react";
import { User, Mail, Eye, EyeOff, Upload } from "lucide-react";
import { Card, CardContent } from "../components/common/Card";
import { Button } from "../components/common/Button";
import { TextField } from "../components/common/TextField";
import { InlineLoader } from "../components/common/Loader";
import { useApi } from "../hooks/useApi";
import { useAuth } from "../contexts/AuthContext";
import { useToastContext } from "../contexts/ToastContext";
import apiService from "../services/api";

export const Profile = () => {
  const { user, setUser } = useAuth();
  const toast = useToastContext();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("edit");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profileImage: null,
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const { execute } = useApi();

  const fetchProfile = async () => {
    setLoading(true);
    try {
      // Get user_id from AuthContext or localStorage (like old admin panel)
      const userId = user?.user_id || localStorage.getItem("userId");
      if (!userId) {
        console.error("No user ID found");
        setLoading(false);
        return;
      }

      // Add user_id as query parameter (like old admin panel)
      const response = await apiService.getProfile(userId);
      if (response.success && response.data) {
        const userData = response.data.user_arr || response.data;
        setProfile(userData);
        setFormData({
          name: userData.name || userData.first_name || "",
          email: userData.email || "",
          profileImage: userData.image || null,
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [user]);

  // Cleanup object URLs to prevent memory leaks
  useEffect(() => {
    return () => {
      if (formData.profileImage && formData.profileImage instanceof File) {
        URL.revokeObjectURL(URL.createObjectURL(formData.profileImage));
      }
    };
  }, [formData.profileImage]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file instanceof File) {
      // Revoke previous object URL if it exists
      if (formData.profileImage && formData.profileImage instanceof File) {
        URL.revokeObjectURL(URL.createObjectURL(formData.profileImage));
      }
      setFormData((prev) => ({
        ...prev,
        profileImage: file,
      }));
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSaveProfile = async () => {
    // Basic validation
    if (!formData.name || !formData.email) {
      toast.error("Name and Email are required fields");
      return;
    }

    setSaving(true);
    try {
      // Create FormData for image upload (like old admin panel)
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append(
        "user_id",
        user?.user_id || localStorage.getItem("userId")
      );

      if (formData.profileImage) {
        formDataToSend.append("image", formData.profileImage);
      }

      const response = await execute(
        () => apiService.editProfile(formDataToSend),
        {
          showLoading: true,
          showSuccess: true,
          showError: true,
          successMessage: "Profile updated successfully",
          onSuccess: (apiResponse) => {
            const updatedUserData = apiResponse.data.user_arr;
            setProfile(updatedUserData);

            if (typeof setUser === "function") {
              setUser(updatedUserData);
            } else {
              console.error("AuthContext's setUser is not a function!");
            }

            fetchProfile();
          },
        onError: (error) => {
          console.error("Profile update failed:", error);
        },
        }
      );
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords don't match");
      return;
    }

    setSaving(true);
    try {
      // Use the same format as old admin panel
      const passwordDataToSend = {
        user_id: user?.user_id || localStorage.getItem("userId"),
        old_password: passwordData.oldPassword,
        new_password: passwordData.newPassword,
      };

      const response = await execute(
        () => apiService.changePassword(passwordDataToSend),
        {
          showLoading: true,
          showSuccess: true,
          showError: true,
          successMessage: "Password changed successfully",
          onSuccess: (apiResponse) => {
            // Clear password fields after successful change
            setPasswordData({
              oldPassword: "",
              newPassword: "",
              confirmPassword: "",
            });
          },
          onError: (error) => {
            console.error("Password change failed:", error);
          },
        }
      );
    } catch (error) {
      console.error("Error changing password:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <InlineLoader text="Loading profile..." />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg max-w-4xl mx-auto p-6 border border-gray-300">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col items-center justify-center">
            <div className="text-center">
              <div className="relative inline-block mb-4">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                  {formData.profileImage &&
                  formData.profileImage instanceof File ? (
                    <img
                      src={URL.createObjectURL(formData.profileImage)}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : profile?.image && profile.image !== "NA" ? (
                    <img
                      src={`${
                        process.env.REACT_APP_IMAGE_PATH ||
                        "http://localhost:5001/webservice/Images"
                      }/${profile.image}`}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-16 h-16 text-gray-400" />
                  )}
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-1">
                {profile?.name || profile?.first_name || "Admin User"}
              </h2>
              <p className="text-gray-600">
                {profile?.email || "admin@example.com"}
              </p>
            </div>
          </div>

          <div>
            <div className="flex mb-6">
              <button
                onClick={() => setActiveTab("edit")}
                className={`px-4 py-2 rounded-lg font-medium cursor-pointer ${
                  activeTab === "edit"
                    ? "bg-primary text-white"
                    : "bg-transparent text-primary hover:bg-gray-200"
                }`}
              >
                Edit Profile
              </button>
              <button
                onClick={() => setActiveTab("password")}
                className={`px-4 py-2 rounded-lg font-medium cursor-pointer ${
                  activeTab === "password"
                    ? "bg-primary text-white"
                    : "bg-transparent text-primary hover:bg-gray-200"
                }`}
              >
                Change Password
              </button>
            </div>

            {activeTab === "edit" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <TextField
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <TextField
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    icon={Mail}
                    iconPosition="left"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Image
                  </label>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 shrink-0 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
                      {formData.profileImage &&
                      formData.profileImage instanceof File ? (
                        <img
                          src={URL.createObjectURL(formData.profileImage)}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : profile?.image && profile.image !== "NA" ? (
                        <img
                          src={`${
                            process.env.REACT_APP_IMAGE_PATH ||
                            "http://localhost:5001/webservice/Images"
                          }/${profile.image}`}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-8 h-8 text-gray-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <input
                        type="file"
                        id="profileImage"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="profileImage"
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose File
                      </label>
                      <p className="text-sm text-gray-500 mt-1">
                        {formData.profileImage
                          ? formData.profileImage.name
                          : "No file chosen"}
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="primary"
                  onClick={handleSaveProfile}
                  loading={saving}
                  className="w-full"
                >
                  Update
                </Button>
              </div>
            )}

            {activeTab === "password" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Old Password
                  </label>
                  <div className="relative">
                    <TextField
                      name="oldPassword"
                      type={showPasswords.old ? "text" : "password"}
                      value={passwordData.oldPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter Old Password"
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("old")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPasswords.old ? (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <TextField
                      name="newPassword"
                      type={showPasswords.new ? "text" : "password"}
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter New Password"
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("new")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPasswords.new ? (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <TextField
                      name="confirmPassword"
                      type={showPasswords.confirm ? "text" : "password"}
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter Confirm Password"
                    />
                    <button
                      type="button"
                      onClick={() => togglePasswordVisibility("confirm")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2"
                    >
                      {showPasswords.confirm ? (
                        <EyeOff className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Eye className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  variant="primary"
                  onClick={handleChangePassword}
                  loading={saving}
                  className="w-full"
                >
                  {saving ? "Updating..." : "Update"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
