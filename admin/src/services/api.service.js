import { supabase } from "./supabase";

export const getStudentById = async (studentId) =>
  supabase
    .from("students")
    .select("email, school_id, degree_id, class_year, role, status, created_at, update_at")
    .eq("id", studentId)
    .maybeSingle();

export const getStudentByEmail = async (email) =>
  supabase
    .from("students")
    .select("id, school_id, degree_id, class_year")
    .eq("email", email)
    .maybeSingle();

export const getStudentByProfile = async (email, school_id, degree_id, class_year) =>
  supabase
    .from("students")
    .select("id")
    .eq("email", email)
    .eq("school_id", school_id)
    .eq("degree_id", degree_id)
    .eq("class_year", class_year)
    .maybeSingle();

export const getSchools = async () =>
  supabase
    .from("schools")
    .select("id, name, sort")
    .eq("status", "active")
    .order("sort", { ascending: true, nullsFirst: false });

export const getAllSchools = async () =>
  supabase
    .from("schools")
    .select("*")
    .order("sort", { ascending: true, nullsFirst: false });

export const insertSchool = async (school) =>
  supabase
    .from("schools")
    .insert([school])
    .select()
    .single();

export const updateSchool = async (schoolId, school) =>
  supabase
    .from("schools")
    .update(school)
    .eq("id", schoolId)
    .select()
    .single();

export const deleteSchool = async (schoolId) =>
  supabase
    .from("schools")
    .delete()
    .eq("id", schoolId);

export const getDegrees = async () =>
  supabase
    .from("degrees")
    .select("id, name, sort")
    .eq("status", "active")
    .order("sort", { ascending: true, nullsFirst: false });

export const getAllDegrees = async () =>
  supabase
    .from("degrees")
    .select("*")
    .order("sort", { ascending: true, nullsFirst: false });

export const insertDegree = async (degree) =>
  supabase
    .from("degrees")
    .insert([degree])
    .select()
    .single();

export const updateDegree = async (degreeId, degree) =>
  supabase
    .from("degrees")
    .update(degree)
    .eq("id", degreeId)
    .select()
    .single();

export const deleteDegree = async (degreeId) =>
  supabase
    .from("degrees")
    .delete()
    .eq("id", degreeId);

export const getPeopleByUserId = async (userId) =>
  supabase
    .from("ratings")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

export const getRatingById = async (ratingId) =>
  supabase
    .from("ratings")
    .select("*")
    .eq("id", ratingId)
    .maybeSingle();

export const updateRatingById = async (ratingId, rating) =>
  supabase
    .from("ratings")
    .update(rating)
    .eq("id", ratingId)
    .select()
    .single();

export const insertRating = async (rating) =>
  supabase
    .from("ratings")
    .insert(rating)
    .select()
    .single();

export const insertStudent = async (email, school_id, degree_id, class_year, role = 'student') =>
  supabase
    .from("students")
    .insert([
      {
        email,
        school_id,
        degree_id,
        class_year,
        role,
      },
    ])
    .select("id")
    .single();

export const getStudents = async () =>
  supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });

export const updateStudentStatus = async (studentId, status) =>
  supabase
    .from("students")
    .update({ 
      status: status,
      update_at: new Date().toISOString()
    })
    .eq("id", studentId)
    .select()
    .single();

export const updateStudentRoleByEmail = async (email, role) =>
  supabase
    .from("students")
    .update({ 
      role: role,
      update_at: new Date().toISOString()
    })
    .eq("email", email)
    .select()
    .single();

// Get all ratings with student data joined
export const getAllRatings = async () =>
  supabase
    .from("ratings")
    .select(`
      *,
      students (
        id,
        email,
        school_id,
        degree_id,
        class_year
      )
    `)
    .order("created_at", { ascending: false });

// Get ratings by user_id
export const getRatingsByUserId = async (userId) =>
  supabase
    .from("ratings")
    .select(`
      *,
      students (
        id,
        email,
        school_id,
        degree_id,
        class_year
      )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

// Get a single rating by id
export const getRatingByIdWithDetails = async (ratingId) =>
  supabase
    .from("ratings")
    .select(`
      *,
      students (
        id,
        email,
        school_id,
        degree_id,
        class_year
      )
    `)
    .eq("id", ratingId)
    .maybeSingle();

// Delete rating by id
export const deleteRating = async (ratingId) =>
  supabase
    .from("ratings")
    .delete()
    .eq("id", ratingId);

// Get ratings by student criteria (first_name, last_name, school_id, degree_id, class_year)
// Note: school_id, degree_id, class_year are filtered client-side from the joined students table
export const getRatingsByStudent = async (first_name, last_name, school_id, degree_id, class_year) => {
  const result = await supabase
    .from("ratings")
    .select(`
      *,
      students (
        id,
        email,
        school_id,
        degree_id,
        class_year
      )
    `)
    .eq("first_name", first_name)
    .eq("last_name", last_name)
    .order("created_at", { ascending: false });

  if (result.error) return result;

  // Filter by student criteria (school_id, degree_id, class_year from joined students table)
  if (result.data) {
    result.data = result.data.filter((rating) => {
      const student = rating.students;
      if (!student) return false;
      return (
        String(student.school_id) === String(school_id) &&
        String(student.degree_id) === String(degree_id) &&
        String(student.class_year) === String(class_year)
      );
    });
  }

  return result;
};