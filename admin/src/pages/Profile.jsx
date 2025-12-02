import React, { useState, useEffect } from "react";
import { User, Mail, Eye, EyeOff, Upload } from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { TextField } from "../components/ui/TextField";
import { InlineLoader } from "../components/ui/Loader";
import { useAuthContext } from "../context/AuthContext";
import { useToastContext } from "../context/ToastContext";
import { supabase } from "../services/supabase";

export const Profile = () => {
  const { user } = useAuthContext();
  const toast = useToastContext();
  const [profile, setProfile] = useState(null);
  const [activeTab, setActiveTab] = useState("edit");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    new: false,
    confirm: false,
  });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    profileImage: null,
  });
  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const fetchProfile = async () => {
    setLoading(true);
    try {
      if (!user) {
        console.error("No user found");
        setLoading(false);
        return;
      }

      // Get user data from Supabase auth
      const { data: { user: authUser }, error: userError } = await supabase.auth.getUser();
      
      if (userError) throw userError;

      if (authUser) {
        // Get user metadata (name, image stored in user_metadata)
        // Check for image in multiple possible fields
        const imageValue = authUser.user_metadata?.image || 
                          authUser.user_metadata?.avatar_url || 
                          authUser.user_metadata?.picture || 
                          null;
        
        const userData = {
          id: authUser.id,
          email: authUser.email,
          name: authUser.user_metadata?.name || authUser.user_metadata?.full_name || "",
          image: imageValue,
        };

        console.log("Profile fetched - user metadata:", authUser.user_metadata);
        console.log("Profile fetched - image value:", imageValue);

        setProfile(userData);
        setFormData({
          name: userData.name || "",
          email: userData.email || "",
          profileImage: imageValue || null,
        });
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      toast.error(error.message || "Failed to fetch profile");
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

  // Helper function to get the correct image URL using getPublicUrl
  const getImageUrl = (imagePath) => {
    // Return null for empty/invalid paths
    if (!imagePath || imagePath === "NA" || typeof imagePath !== 'string' || imagePath.trim() === '') {
      return null;
    }
    
    // Extract filename from URL if it's a full URL
    let fileName = imagePath;
    if (imagePath.includes('/')) {
      // Extract just the filename from the URL
      fileName = imagePath.split('/').pop() || '';
    }
    
    // If filename is empty after extraction, return null
    if (!fileName || fileName.trim() === '') {
      return null;
    }
    
    // Always use getPublicUrl to ensure correct URL format
    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);
    
    return publicUrl;
  };

  const handleSaveProfile = async () => {
    // Basic validation
    if (!formData.name || !formData.email) {
      toast.error("Name and Email are required fields");
      return;
    }

    if (!user) {
      toast.error("User not found. Please log in again.");
      return;
    }

    setSaving(true);
    try {
      let imageUrl = profile?.image || null;

      // If profileImage is a File, upload it to Supabase Storage
      if (formData.profileImage instanceof File) {
        try {
          const fileExt = formData.profileImage.name.split('.').pop();
          const fileName = `${user.id}-${Math.random()}.${fileExt}`;
          const filePath = fileName;

          console.log("Uploading image:", { fileName, filePath, fileSize: formData.profileImage.size });

          // Upload image to Supabase Storage (avatars bucket)
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, formData.profileImage, {
              cacheControl: '3600',
              upsert: true
            });

          console.log("Upload result:", { uploadData, uploadError });

          if (uploadError) {
            // Check if it's an RLS policy error
            if (uploadError.message?.includes('row-level security') || uploadError.message?.includes('policy')) {
              toast.error("Storage permission denied. Please check bucket policies.");
              console.error("Storage RLS policy error:", uploadError);
            } else {
              // Other storage errors
              console.error("Storage upload failed:", uploadError);
              toast.warning("Image upload failed, but profile will be saved without image.");
            }
          } else {
            // Get public URL
            const { data: { publicUrl } } = supabase.storage
              .from('avatars')
              .getPublicUrl(filePath);
            
            console.log("Image uploaded successfully, public URL:", publicUrl);
            imageUrl = publicUrl;
          }
        } catch (storageError) {
          // If storage is not available, continue without image
          console.error("Storage not available, skipping image upload:", storageError);
        }
      }

      // Update user metadata in Supabase auth
      // Store image in multiple fields for compatibility
      const metadataUpdate = {
        name: formData.name,
        full_name: formData.name,
        image: imageUrl,
        avatar_url: imageUrl,  // Some OAuth providers use this
        picture: imageUrl,     // Google OAuth uses this
      };
      
      console.log("Updating user metadata:", metadataUpdate);
      
      const { data, error } = await supabase.auth.updateUser({
        email: formData.email,
        data: metadataUpdate
      });

      console.log("Update result:", { data, error });

      if (error) throw error;

      toast.success("Profile updated successfully");
      
      // Update local state immediately with the new image
      const updatedUserData = {
        id: data.user.id,
        email: data.user.email,
        name: formData.name,
        image: imageUrl,
      };
      setProfile(updatedUserData);
      setFormData(prev => ({
        ...prev,
        profileImage: imageUrl, // Store the URL string, not the File
      }));
      
      // Force refresh to get the latest data
      await fetchProfile();
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords don't match");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setSaving(true);
    try {
      // Update password using Supabase auth
      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword
      });

      if (error) throw error;

      toast.success("Password changed successfully");
      
      // Clear password fields after successful change
      setPasswordData({
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Error changing password:", error);
      toast.error(error.message || "Failed to change password");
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
                  {formData.profileImage instanceof File ? (
                    <img
                      src={URL.createObjectURL(formData.profileImage)}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (() => {
                      const imagePath = profile?.image || formData.profileImage;
                      const imageUrl = getImageUrl(imagePath);
                      console.log("Rendering image - path:", imagePath, "url:", imageUrl);
                      return imageUrl ? (
                        <img
                          src={imageUrl}
                          alt="Profile"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            console.log("Image failed to load:", imageUrl);
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <User className="w-16 h-16 text-gray-400" />
                      );
                    })()}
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
                      {formData.profileImage instanceof File ? (
                        <img
                          src={URL.createObjectURL(formData.profileImage)}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (() => {
                          const imageUrl = getImageUrl(profile?.image || formData.profileImage);
                          return imageUrl ? (
                            <img
                              src={imageUrl}
                              alt="Profile"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          ) : (
                            <User className="w-8 h-8 text-gray-400" />
                          );
                        })()}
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
