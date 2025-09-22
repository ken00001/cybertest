-- Migration script to add school_id, degree_id, and class_year columns to user_master table
-- Run this script on your database to support the new email validation functionality

-- Add new columns to user_master table
ALTER TABLE user_master 
ADD COLUMN school_id INT NULL,
ADD COLUMN degree_id INT NULL,
ADD COLUMN class_year VARCHAR(10) NULL;

-- Add foreign key constraints (optional, for data integrity)
-- ALTER TABLE user_master 
-- ADD CONSTRAINT fk_user_school FOREIGN KEY (school_id) REFERENCES school_master(school_id);

-- ALTER TABLE user_master 
-- ADD CONSTRAINT fk_user_degree FOREIGN KEY (degree_id) REFERENCES degree_master(degree_id);

-- Add indexes for better performance
CREATE INDEX idx_user_school_degree_class ON user_master(school_id, degree_id, class_year);
CREATE INDEX idx_user_email_school_degree ON user_master(email, school_id, degree_id, class_year);

-- Update existing records to have NULL values for the new columns (they will be populated when users log in)
-- This is already handled by the ALTER TABLE statements above

-- Verify the changes
-- SELECT COLUMN_NAME, DATA_TYPE, IS_NULLABLE 
-- FROM INFORMATION_SCHEMA.COLUMNS 
-- WHERE TABLE_NAME = 'user_master' 
-- AND COLUMN_NAME IN ('school_id', 'degree_id', 'class_year');
