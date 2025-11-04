const connection = require("../db/config");
const { executeQuery } = require("../db/queryHelper");
const messages = require("../language_messages");
const languageMessages = require("../language_messages");
const { mailer } = require("./mailer");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");
const { request, response } = require("express");
const secretKey = "T8@4fP!g7z1K^mW9b@uD#hV5R2tLx3Q";

const getSchoolList = async (request, response) => {
  const sqlQuery =
    "SELECT school_id, school_name FROM school_master WHERE delete_flag = 0 ORDER BY school_name ASC";

  executeQuery(sqlQuery, (err, results) => {
    if (err) {
      console.error("Error fetching school data:", err);
      return response.status(200).json({
        success: false,
        msg: languageMessages.internalServerError,
      });
    }

    return response.status(200).json({
      success: true,
      schools: results,
    });
  });
};

const getDegreeList = async (request, response) => {
  const sqlQuery =
    "SELECT degree_id, degree_name FROM degree_master WHERE delete_flag = 0";

  executeQuery(sqlQuery, (err, results) => {
    if (err) {
      console.error("Error fetching Degree data:", err);

      return response.status(200).json({
        success: false,
        msg: languageMessages.internalServerError,
      });
    }

    return response.status(200).json({
      success: true,
      degree: results,
    });
  });
};

const getPrivacy = async (request, response) => {
  const sqlQuery =
    "SELECT content FROM content_master WHERE content_type = 1 AND delete_flag = 0";

  executeQuery(sqlQuery, (err, results) => {
    if (err) {
      console.error("Error fetching content:", err);

      return response.status(200).json({
        success: false,
        msg: "Internal Server Error",
      });
    }

    return response.status(200).json({
      success: true,
      data: results,
    });
  });
};

const getPeople = async (request, response) => {
  const { user_id } = request.query;
  console.log(user_id);

  try {
    if (!user_id) {
      return response.status(200).json({
        success: false,
        message: languageMessages.msg_empty_otp,
        key: 1,
      });
    }

    const sqlQuery =
      "SELECT ranking_user_id, first_name, last_name FROM ranking_master WHERE delete_flag = 0 and user_id = ?";

    executeQuery(sqlQuery, [user_id], (err, results) => {
      if (err) {
        console.error("Error fetching People data:", err);
        return response.status(200).json({
          success: false,
          msg: languageMessages.internalServerError,
          key: 2,
        });
      }

      return response.status(200).json({
        success: true,
        people: results,
      });
    });
  } catch (err) {
    return response.status(200).json({
      success: false,
      message: languageMessages.internalServerError,
      key: 7,
    });
  }
};

const login = async (request, response) => {
  try {
    const { school_id, degree_id, class_year, email, otp } = request.body;
    // Convert email to lowercase for case-insensitive comparison
    const normalizedEmail = email ? email.toLowerCase() : email;
    console.log("School id ", school_id);
    console.log("Degree id ", degree_id);
    console.log("Class year ", class_year);
    console.log("Email ", email);
    console.log("OTP ", otp);

    if (!school_id) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.msg_empty_param,
        key: "school_id",
      });
    }

    if (!degree_id) {
      return response.status(200).json({
        success: false,
        msg: "Degree is required",
        key: "degree_id",
      });
    }

    if (!class_year) {
      return response.status(200).json({
        success: false,
        msg: "Class year is required",
        key: "class_year",
      });
    }

    if (!email) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.msg_empty_param,
        key: "email",
      });
    }

    if (!otp) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.msg_empty_otp,
        key: "otp",
      });
    }

    const checkSchoolSql =
      "SELECT school_id FROM school_master WHERE school_id = ? AND delete_flag = 0";

    executeQuery(checkSchoolSql, [school_id], (err, schoolResult) => {
      if (err) {
        return response.status(200).json({
          success: false,
          msg: languageMessages.internalServerError,
          error: err.message,
          key: 1,
        });
      }

      if (schoolResult.length == 0) {
        return response.status(200).json({
          success: false,
          msg: "data not found",
          key: 2,
        });
      }

      const checkEmailSql =
        "SELECT user_id, school_id, degree_id, class_year, active_flag, otp_verify, name FROM user_master WHERE LOWER(email) = ? AND delete_flag = 0";

      executeQuery(checkEmailSql, [normalizedEmail], (error, result) => {
        if (error) {
          return response.status(200).json({
            success: false,
            msg: languageMessages.internalServerError,
            error: error.message,
            key: 3,
          });
        }

        if (result.length === 0) {
          return response.status(200).json({
            success: false,
            msg: languageMessages.emailNotFound,
            key: 4,
          });
        }

        if (result[0].active_flag === 0) {
          return response.status(200).json({
            success: false,
            msg: languageMessages.accountdeactivated,
            key: 5,
          });
        }

        // Validate school/degree/class combination only if user has previously logged in
        const user = result[0];
        if (
          user.otp_verify === 1 &&
          user.school_id &&
          user.degree_id &&
          user.class_year
        ) {
          if (
            user.school_id != school_id ||
            user.degree_id != degree_id ||
            user.class_year != class_year
          ) {
            return response.status(200).json({
              success: false,
              msg: "This email is already connected to a different account. Please make sure you entered the information correctly.",
              key: 6,
            });
          }
        }

        const checkOTPSql =
          "SELECT user_id, updatetime FROM user_master WHERE LOWER(email) = ? AND otp = ? AND delete_flag = 0";

        executeQuery(
          checkOTPSql,
          [normalizedEmail, otp],
          (error, otpResult) => {
            if (error) {
              return response.status(200).json({
                success: false,
                msg: languageMessages.internalServerError,
                error: error.message,
                key: 6,
              });
            }

            if (otpResult.length == 0) {
              return response.status(200).json({
                success: false,
                msg: languageMessages.wrongotp,
                key: "otp",
              });
            }

            // Check if OTP has expired (10 minutes)
            const otpTime = new Date(otpResult[0].updatetime);
            const currentTime = new Date();
            const timeDifference = (currentTime - otpTime) / (1000 * 60); // difference in minutes

            if (timeDifference > 10) {
              return response.status(200).json({
                success: false,
                msg: "OTP has expired. Please request a new OTP.",
                key: "otp",
              });
            }

            const updateOtpSql =
              "UPDATE user_master SET otp_verify = 1, otp = NULL, school_id = ?, degree_id = ?, class_year = ?, updatetime = NOW() WHERE LOWER(email) = ?";

            executeQuery(
              updateOtpSql,
              [school_id, degree_id, class_year, normalizedEmail],
              (error) => {
                if (error) {
                  return response.status(200).json({
                    success: false,
                    msg: languageMessages.internalServerError,
                    error: error.message,
                    key: 8,
                  });
                }

                const token = jwt.sign(
                  { userId: result[0].user_id, userType: "user" },
                  secretKey,
                  { expiresIn: "1h" }
                );

                return response.status(200).json({
                  success: true,
                  msg: languageMessages.loginSuccessfully,
                  token, // Send the token to the frontend
                });
              }
            );
          }
        );
      });
    });
  } catch (error) {
    console.error("Error:", error);

    return response.status(500).json({
      success: false,
      msg: languageMessages.internalServerError,
    });
  }
};

const ranknow = async (request, response) => {
  const {
    user_id,
    school_id,
    degree_id,
    first_name,
    last_name,
    ranking_yourself,
    class_year,
    sameschool,
    samename,
    ratingOne,
    ratingTwo,
    ratingThree,
    ratingFour,
    ratingFive,
    ratingSix,
    ratingSeven,
    minoritygroup,
    feedback,
  } = request.body;

  try {
    // IMPORTANT: Duplicate check does NOT include same_name field
    // This ensures duplicates are NEVER created regardless of the same_name answer
    // The check is based on: user_id, school_id, degree_id, class_year, first_name, last_name
    // Using LOWER() for case-insensitive name matching to prevent duplicates from casing differences
    const checkQuery = `
      SELECT COUNT(*) AS count
        FROM ranking_master
      WHERE user_id = ? 
        AND school_id = ? 
        AND degree_id = ? 
        AND class_year = ? 
        AND LOWER(TRIM(first_name)) = LOWER(TRIM(?))
        AND LOWER(TRIM(last_name)) = LOWER(TRIM(?))
        AND delete_flag = 0
    `;

    executeQuery(
      checkQuery,
      [user_id, school_id, degree_id, class_year, first_name, last_name],
      (err, result) => {
        if (err) {
          return response.status(200).json({
            success: false,
            msg: languageMessages.internalServerError,
            error: err.message,
          });
        }

        if (result[0].count > 0) {
          // User has already ranked this person - update the existing rating
          const updateQuery = `
            UPDATE ranking_master SET 
              school_id = ?, degree_id = ?, degree = ?, ranking_yourself = ?, class_year = ?, 
              same_school = ?, same_name = ?, critical_thinking_skill = ?, professional_skill = ?, 
              team_skill = ?, motivation_skill = ?, leadership_skill = ?, company_person = ?, 
              want_this_student = ?, check_minority_group = ?, updatetime = NOW()
            WHERE user_id = ? 
              AND school_id = ? 
              AND degree_id = ? 
              AND class_year = ? 
              AND LOWER(TRIM(first_name)) = LOWER(TRIM(?))
              AND LOWER(TRIM(last_name)) = LOWER(TRIM(?))
              AND delete_flag = 0
          `;

          const updateValues = [
            school_id,
            degree_id,
            degree_id,
            ranking_yourself,
            class_year,
            sameschool,
            samename || "no", // Store original value, default to "no" if empty
            ratingOne,
            ratingTwo,
            ratingThree,
            ratingFour,
            ratingFive,
            ratingSix,
            ratingSeven,
            minoritygroup,
            user_id,
            school_id,
            degree_id,
            class_year,
            first_name,
            last_name,
          ];

          executeQuery(updateQuery, updateValues, (updateErr, updateResult) => {
            if (updateErr) {
              return response.status(200).json({
                success: false,
                msg: languageMessages.internalServerError,
                error: updateErr.message,
              });
            }

            return response.status(200).json({
              success: true,
              msg: "Rating updated successfully",
              result: updateResult,
            });
          });
        } else {
          const query = `
            INSERT INTO ranking_master (
              user_id, school_id, degree_id, degree, first_name, last_name, ranking_yourself, class_year, same_school, same_name,
              critical_thinking_skill, professional_skill, team_skill, motivation_skill, leadership_skill, company_person,
              want_this_student, check_minority_group, feedback, delete_flag, createtime, updatetime
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW(), NOW())
          `;

          const values = [
            user_id,
            school_id,
            degree_id,
            degree_id, // Using degree_id as degree value since degree field is required
            first_name,
            last_name,
            ranking_yourself,
            class_year,
            sameschool,
            samename || "no", // Store original value, default to "no" if empty
            ratingOne,
            ratingTwo,
            ratingThree,
            ratingFour,
            ratingFive,
            ratingSix,
            ratingSeven,
            minoritygroup || "N/A", // Default to 'N/A' if minoritygroup is not provided
            feedback || "", // Default to empty string if feedback is not provided
          ];

          executeQuery(query, values, async (err, result) => {
            if (err) {
              return response.status(200).json({
                success: false,
                msg: languageMessages.internalServerError,
                error: err.message,
              });
            }

            if (result.affectedRows > 0) {
              return response.status(200).json({
                success: true,
                msg: "Data inserted successfully",
                result: result,
              });
            } else {
              return response.status(200).json({
                success: false,
                msg: "Failed to insert data",
              });
            }
          });
        }
      }
    );
  } catch (error) {
    return response.status(200).json({
      success: false,
      msg: languageMessages.internalServerError,
      error: error.message,
      key: "10",
    });
  }
};

const getRankingDetails = async (request, response) => {
  const { ranking_user_id } = request.params; // Get the ID from request parameters
  console.log("Received ranking_user_id:", ranking_user_id);

  if (!ranking_user_id) {
    return response.status(200).json({
      success: false,
      msg: "ranking_user_id is required",
    });
  }

  // SECURITY FIX: Verify JWT token and extract user_id
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return response.status(401).json({
      success: false,
      msg: "Unauthorized access. Token required.",
      key: "unauthorized",
    });
  }

  const token = authHeader.substring(7); // Remove 'Bearer ' prefix

  let authenticatedUserId;
  try {
    const decoded = jwt.verify(token, secretKey);
    authenticatedUserId = decoded.userId; // Note: token uses 'userId' (camelCase)
    console.log("Authenticated user_id:", authenticatedUserId);
  } catch (jwtError) {
    console.warn("JWT verification failed:", jwtError.message);
    if (jwtError.name === "TokenExpiredError") {
      return response.status(401).json({
        success: false,
        msg: "Token has expired. Please login again.",
        key: "token_expired",
      });
    } else if (jwtError.name === "JsonWebTokenError") {
      return response.status(401).json({
        success: false,
        msg: "Invalid token. Please login again.",
        key: "invalid_token",
      });
    } else {
      return response.status(401).json({
        success: false,
        msg: "Authentication failed.",
        key: "auth_failed",
      });
    }
  }

  // SECURITY FIX: Add user_id check to ensure users can only access their own rankings
  const sqlQuery = `
    SELECT 
      rm.user_id, 
      rm.school_id, 
      rm.degree_id,
      rm.first_name, 
      rm.last_name, 
      rm.school_name, 
      rm.degree, 
      rm.class_year, 
      rm.same_school, 
      rm.same_name,
      rm.critical_thinking_skill, 
      rm.professional_skill, 
      rm.team_skill, 
      rm.motivation_skill, 
      rm.leadership_skill, 
      rm.company_person, 
      rm.want_this_student, 
      rm.check_minority_group,
      rm.feedback,
      sm.school_name,
      dm.degree_name
    FROM 
      ranking_master rm 
    JOIN 
      school_master sm ON rm.school_id = sm.school_id
    JOIN 
      degree_master dm ON rm.degree_id = dm.degree_id
    WHERE 
      rm.ranking_user_id = ? 
      AND rm.user_id = ?
      AND sm.delete_flag = 0
      AND rm.delete_flag = 0
  `;

  console.log("Executing SQL Query with user_id check:", sqlQuery);

  executeQuery(
    sqlQuery,
    [ranking_user_id, authenticatedUserId],
    (err, results) => {
      if (err) {
        console.error("Error fetching ranking details:", err);
        return response.status(200).json({
          success: false,
          msg: "Internal Server Error",
        });
      }

      if (results.length === 0) {
        return response.status(200).json({
          success: false,
          msg: "No data found for the given ranking_user_id or you don't have access to this ranking",
        });
      }

      console.log("Query Results:", results);

      return response.status(200).json({
        success: true,
        data: results[0],
      });
    }
  );
};

const updateRanking = async (request, response) => {
  const { ranking_user_id } = request.params;

  // SECURITY FIX: Verify JWT token and extract user_id from token, not from request body
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return response.status(401).json({
      success: false,
      msg: "Unauthorized access. Token required.",
      key: "unauthorized",
    });
  }

  const token = authHeader.substring(7); // Remove 'Bearer ' prefix

  let authenticatedUserId;
  try {
    const decoded = jwt.verify(token, secretKey);
    authenticatedUserId = decoded.userId; // Note: token uses 'userId' (camelCase)
    console.log("Authenticated user_id for update:", authenticatedUserId);
  } catch (jwtError) {
    console.warn("JWT verification failed:", jwtError.message);
    if (jwtError.name === "TokenExpiredError") {
      return response.status(401).json({
        success: false,
        msg: "Token has expired. Please login again.",
        key: "token_expired",
      });
    } else if (jwtError.name === "JsonWebTokenError") {
      return response.status(401).json({
        success: false,
        msg: "Invalid token. Please login again.",
        key: "invalid_token",
      });
    } else {
      return response.status(401).json({
        success: false,
        msg: "Authentication failed.",
        key: "auth_failed",
      });
    }
  }

  const {
    school_id,
    first_name,
    last_name,
    ranking_yourself,
    class_year,
    sameschool,
    samename,
    ratingOne,
    ratingTwo,
    ratingThree,
    ratingFour,
    ratingFive,
    ratingSix,
    ratingSeven,
    minoritygroup,
    feedback,
  } = request.body;

  if (!ranking_user_id) {
    return response.status(200).json({
      success: false,
      msg: "ranking_user_id is required",
    });
  }

  // SECURITY FIX: Use authenticatedUserId from token, not from request body
  const sqlQuery = `
  UPDATE ranking_master SET 
      first_name = ?, 
      last_name = ?, 
      ranking_yourself = ?, 
      class_year = ?, 
      same_school = ?, 
      same_name = ?, 
      critical_thinking_skill = ?, 
      professional_skill = ?, 
      team_skill = ?, 
      motivation_skill = ?, 
      leadership_skill = ?, 
      company_person = ?, 
      want_this_student = ?, 
      check_minority_group = ?, 
      feedback = ?,
      delete_flag = 0, 
      updatetime = NOW()
  WHERE user_id = ? and ranking_user_id=?
`;

  const values = [
    first_name,
    last_name,
    ranking_yourself,
    class_year,
    sameschool,
    samename || "no", // Store original value, default to "no" if empty
    ratingOne,
    ratingTwo,
    ratingThree,
    ratingFour,
    ratingFive,
    ratingSix,
    ratingSeven,
    minoritygroup || "N/A", // Default to 'N/A' if minoritygroup is not provided
    feedback || "", // Default to empty string if feedback is not provided
    authenticatedUserId, // SECURITY FIX: Use authenticated user_id from token
    ranking_user_id,
  ];

  executeQuery(sqlQuery, values, (err, result) => {
    if (err) {
      console.error("Error updating ranking:", err);
      return response.status(200).json({
        success: false,
        msg: "Internal Server Error",
        error: err.message,
      });
    }

    if (result.affectedRows === 0) {
      return response.status(200).json({
        success: false,
        msg: "No record found or nothing to update",
      });
    }

    return response.status(200).json({
      success: true,
      msg: "Ranking updated successfully",
    });
  });
};

const generateOTP = () => {
  return Math.floor(1000 + Math.random() * 9000);
};

const sendOtp = async (request, response) => {
  const { email, school_id, degree_id, class_year } = request.body;

  if (!email) {
    return response.status(200).json({
      success: false,
      msg: languageMessages.msg_empty_param,
      key: "email",
    });
  }

  if (!school_id) {
    return response.status(200).json({
      success: false,
      msg: "School is required",
      key: "school_id",
    });
  }

  if (!degree_id) {
    return response.status(200).json({
      success: false,
      msg: "Degree is required",
      key: "degree_id",
    });
  }

  if (!class_year) {
    return response.status(200).json({
      success: false,
      msg: "Class year is required",
      key: "class_year",
    });
  }

  const normalizedEmail = email.toLowerCase();

  try {
    // First check if email exists and validate school/degree/class combination
    const query1 =
      "SELECT email, active_flag, school_id, degree_id, class_year FROM user_master WHERE delete_flag = 0 AND LOWER(email) = ?";

    executeQuery(query1, [normalizedEmail], (checkError, checkSuccess) => {
      if (checkError) {
        return response.status(200).json({
          success: false,
          msg: languageMessages.internalServerError,
          key: "1",
        });
      }

      if (checkSuccess.length > 0) {
        // Email exists - check if it's deactivated
        if (checkSuccess[0].active_flag === 0) {
          return response.status(200).json({
            success: false,
            msg: languageMessages.accountdeactivated,
            key: "5",
          });
        }

        // Email exists and is active - validate school/degree/class combination
        const existingUser = checkSuccess[0];
        if (
          existingUser.school_id &&
          existingUser.degree_id &&
          existingUser.class_year
        ) {
          // User has existing school/degree/class data - validate it matches
          if (
            existingUser.school_id != school_id ||
            existingUser.degree_id != degree_id ||
            existingUser.class_year != class_year
          ) {
            return response.status(200).json({
              success: false,
              msg: "This email is already connected to a different account. Please make sure you entered the information correctly.",
              key: "6",
            });
          }
        } else {
          // User exists but doesn't have school/degree/class data - update it
          const updateUserDataQuery =
            "UPDATE user_master SET school_id = ?, degree_id = ?, class_year = ?, updatetime = NOW() WHERE LOWER(email) = ? AND delete_flag = 0";

          executeQuery(
            updateUserDataQuery,
            [school_id, degree_id, class_year, normalizedEmail],
            (updateError) => {
              if (updateError) {
                return response.status(200).json({
                  success: false,
                  msg: languageMessages.internalServerError,
                  key: "3",
                });
              }
              // Continue with existing user flow
              handleExistingUser(normalizedEmail, response);
            }
          );
          return;
        }

        // School/degree/class matches - proceed with existing user
        handleExistingUser(normalizedEmail, response);
      } else {
        // Email doesn't exist - create new user with school/degree/class data
        handleNewUser(
          normalizedEmail,
          school_id,
          degree_id,
          class_year,
          response
        );
      }
    });
  } catch (error) {
    console.error("Error:", error);
    return response.status(200).json({
      success: false,
      msg: languageMessages.internalServerError,
    });
  }
};

const handleExistingUser = (email, response) => {
  const query =
    "SELECT user_id, active_flag FROM user_master WHERE delete_flag = 0 AND LOWER(email) = ?";

  executeQuery(query, [email], async (queryError, queryResult) => {
    if (queryError) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.internalServerError,
        key: "2",
      });
    }

    if (queryResult.length === 0) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.msgUserNotFound,
      });
    }

    if (queryResult[0].active_flag === 0) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.accountdeactivated,
      });
    }

    const otp = generateOTP();
    const userId = queryResult[0].user_id;

    await sendOtpEmail(email, otp);

    const updateQuery =
      "UPDATE user_master SET otp = ?, updatetime = NOW() WHERE LOWER(email) = ? AND delete_flag = 0";

    executeQuery(updateQuery, [otp, email], (updateError) => {
      if (updateError) {
        return response.status(200).json({
          success: false,
          msg: languageMessages.internalServerError,
          key: "3",
        });
      }

      return response.status(200).json({
        success: true,
        msg: languageMessages.loginSuccessfully,
        key: 7,
        user_id: userId,
      });
    });
  });
};

const handleNewUser = (email, school_id, degree_id, class_year, response) => {
  const otp = generateOTP();

  sendOtpEmail(email, otp);

  const insertQuery =
    "INSERT INTO user_master (email, otp, school_id, degree_id, class_year, createtime) VALUES (?, ?, ?, ?, ?, NOW())";

  executeQuery(
    insertQuery,
    [email, otp, school_id, degree_id, class_year],
    (insertError) => {
      if (insertError) {
        console.error("Database error:", insertError);

        return response.status(200).json({
          success: false,

          msg: languageMessages.otpsendUnSuccess,

          key: "4",
        });
      }

      const selectQuery =
        "SELECT user_id FROM user_master WHERE LOWER(email) = ?";

      executeQuery(selectQuery, [email], (selectError, selectResult) => {
        if (selectError) {
          return response.status(200).json({
            success: false,

            msg: languageMessages.internalServerError,

            key: "5",
          });
        }

        return response.status(200).json({
          success: true,

          msg: languageMessages.createProfileSuccess,

          key: "7",

          user_id: selectResult[0].user_id,
        });
      });
    }
  );
};

const sendOtpEmail = async (email, otp) => {
  const app_name = languageMessages.APP_NAME_WEBSERVISE;

  const message = languageMessages.cinemaOtp;

  const subject = languageMessages.otpVerifyMessage;

  const title = languageMessages.titleSignup;

  const app_logo = languageMessages.APP_LOGO_WEBSERVISE;

  await mailer(email, app_name, message, subject, title, app_logo, otp);
};

const school = async (request, response) => {
  const { school_name, mysql_time } = request.body;

  try {
    if (!school_name) {
      return response.status(200).json({
        success: false,

        msg: "Fill the School Name",

        key: "school_name",
      });
    }

    const query = `INSERT INTO school_master (school_name, mysql_time, create_time, update_time) VALUES (?, ?, NOW(6), NOW(6))`;

    executeQuery(query, [school_name, mysql_time], (err, result) => {
      if (err) {
        return response.status(200).json({
          success: false,

          error: "Database error",

          err: message.err,
        });
      } else {
        response.status(200).json({
          success: true,

          message: "School created",

          id: result.insertId,
        });
      }
    });
  } catch (err) {
    return response.status(200).json({
      success: false,

      msg: languageMessages.internalServerError,

      err: message.err,
    });
  }
};

const getPreviouslyRatedStudents = async (request, response) => {
  const { school_id, class_year, degree_id } = request.query;

  console.log("School ID:", school_id);
  console.log("Class Year:", class_year);
  console.log("Degree ID:", degree_id);

  try {
    if (!school_id || !class_year || !degree_id) {
      return response.status(200).json({
        success: false,
        message: "school_id, class_year, and degree_id are required",
        key: 1,
      });
    }

    const sqlQuery = `
      SELECT DISTINCT 
        MIN(ranking_user_id) as id,
        first_name,
        last_name,
        CONCAT(first_name, ' ', last_name) as full_name,
        school_id,
        degree_id,
        class_year
      FROM ranking_master 
      WHERE delete_flag = 0 
        AND school_id = ? 
        AND class_year = ?
        AND degree_id = ?
      GROUP BY first_name, last_name, school_id, degree_id, class_year
      ORDER BY first_name, last_name
    `;

    executeQuery(
      sqlQuery,
      [school_id, class_year, degree_id],
      (err, results) => {
        if (err) {
          console.error("Error fetching previously rated students:", err);
          return response.status(200).json({
            success: false,
            msg: languageMessages.internalServerError,
            key: 2,
          });
        }

        return response.status(200).json({
          success: true,
          students: results,
        });
      }
    );
  } catch (err) {
    return response.status(200).json({
      success: false,
      message: languageMessages.internalServerError,
      key: 7,
    });
  }
};

const getRankfinalDetails = async (request, response) => {
  const { user_id } = request.body;

  if (!user_id) {
    return response.status(200).json({
      success: false,

      msg: "user_id is required",
    });
  }

  const sqlQuery = `

    SELECT 

      critical_thinking_skill, professional_skill, team_skill, motivation_skill, 

      leadership_skill, company_person, want_this_student, check_minority_group 

    FROM 

      ranking_master 

    WHERE 

      user_id = ? 

      AND delete_flag = 0`;

  console.log("Executing SQL Query:", sqlQuery);

  executeQuery(sqlQuery, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching ranking details:", err);

      return response.status(500).json({
        success: false,

        msg: "Internal Server Error",
      });
    }

    if (results.length === 0) {
      return response.status(404).json({
        success: false,

        msg: "No data found for the given ranking_user_id",
      });
    }

    console.log("Query Results:", results);

    return response.status(200).json({
      success: true,
      data: results[0],
    });
  });
};

const showUserList = async (request, response) => {
  try {
    const sqlQuery =
      "SELECT  user_id, email, active_flag, createtime FROM user_master WHERE delete_flag = 0";

    executeQuery(sqlQuery, (err, results) => {
      if (err) {
        console.error("Error fetching User data:", err);

        return response.status(200).json({
          success: false,

          msg: languageMessages.internalServerError,
        });
      }

      if (results.length > 0) {
        return response.status(200).json({
          success: true,

          data: results,
        });
      }
    });
  } catch (error) {
    return response.status(200).json({
      success: false,

      messages: languageMessages.internalServerError,

      key: 2,
    });
  }
};

const showSchoolList = async (request, response) => {
  try {
    const sqlQuery =
      "SELECT  school_id, school_name, create_time FROM school_master WHERE delete_flag = 0";

    executeQuery(sqlQuery, (err, results) => {
      if (err) {
        console.error("Error fetching User data:", err);

        return response.status(200).json({
          success: false,

          msg: languageMessages.internalServerError,
        });
      }

      if (results.length > 0) {
        return response.status(200).json({
          success: true,

          data: results,
        });
      }
    });
  } catch (error) {
    return response.status(200).json({
      success: false,

      messages: languageMessages.internalServerError,

      key: 2,
    });
  }
};

const addNewSchool = async (request, response) => {
  try {
    const { school_name } = request.body;

    if (!school_name) {
      return response.status(200).json({
        success: false,
        msg: languageMessages.msg_empty_param,
      });
    }

    const sqlQuery =
      "INSERT INTO school_master (school_name, create_time, delete_flag) VALUES (?, NOW(), 0)";

    executeQuery(sqlQuery, [school_name], (err, results) => {
      if (err) {
        console.error("Error adding new school:", err);

        return response.status(500).json({
          success: false,

          msg: languageMessages.internalServerError,
        });
      }

      return response.status(200).json({
        success: true,

        msg: languageMessages.createSchoolSuccess,

        data: {
          school_id: results.insertId,

          school_name,
        },
      });
    });
  } catch (error) {
    console.error("Unexpected error:", error);

    return response.status(500).json({
      success: false,

      msg: languageMessages.internalServerError,
    });
  }
};

module.exports = {
  getSchoolList,
  getDegreeList,
  getPrivacy,
  getPeople,
  login,
  getRankingDetails,
  updateRanking,
  ranknow,
  sendOtp,
  school,
  getRankfinalDetails,
  getPreviouslyRatedStudents,
  showUserList,
  showSchoolList,
  addNewSchool,
};
