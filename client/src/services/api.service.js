import { supabase } from "./supabase";

export const getStudentById = async (studentId) =>
  supabase
    .from("students")
    .select("email, school_id, degree_id, class_year, role")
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

export const getRatingsByUserId = async (userId) =>
  supabase
    .from("ratings")
    .select(
      "id, email, user_id, first_name, last_name, is_another, is_personally, rate1, rate2, rate3, rate4, rate5, rate6, feedback, created_at, updated_at"
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

export const getPreviousRatedStudents = async (school_id, degree_id, class_year) => {
  const result = await supabase
    .from("ratings")
    .select("*")
    .eq("school_id", school_id)
    .eq("degree_id", degree_id)
    .eq("class_year", class_year)
    .order("created_at", { ascending: false });

  if (result.error) return result;

  // Get distinct students by first_name and last_name (keeping the most recent entry)
  const seen = new Set();
  
  const distinctData = result.data.filter((student) => {
    const key = `${student.first_name}-${student.last_name}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  return { ...result, data: distinctData };
};
    
export const getSchools = async () =>
  supabase
    .from("schools")
    .select("id, name, sort")
    .eq("status", "active")
    .order("sort", { ascending: true, nullsFirst: false });

export const getDegrees = async () =>
  supabase
    .from("degrees")
    .select("id, name, sort")
    .eq("status", "active")
    .order("sort", { ascending: true, nullsFirst: false });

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