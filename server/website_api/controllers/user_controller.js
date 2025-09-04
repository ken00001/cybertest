// const { request, response } = require("express");

// const { json } = require("body-parser");

// const bcrypt = require('bcrypt');

// const crypto = require('crypto'); // For generating OTP

// const { fetchUserData, getSocialLinks } = require("./function_app");

const connection = require("../db/config");

const messages = require("../language_messages");

const languageMessages = require("../language_messages");

// const { use } = require("../routes/router");

const { mailer } = require('./mailer');

const nodemailer = require('nodemailer');



const jwt = require('jsonwebtoken');

const { request, response } = require("express");

const secretKey = "T8@4fP!g7z1K^mW9b@uD#hV5R2tLx3Q";





const getSchoolList = async (request, response) => {



  const sqlQuery = 'SELECT school_id, school_name FROM school_master WHERE delete_flag = 0 ORDER BY create_time DESC';



  connection.query(sqlQuery, (err, results) => {

    if (err) {

      console.error('Error fetching school data:', err);

      return response.status(200).json({

        success: false,

        msg: languageMessages.internalServerError,

      });

    }

    // var school = results.school_name;



    return response.status(200).json({

      success: true,

      schools: results,

      // sechool_id: results.school_id,

      // sechool_name: results.school_name,

    });

  });

}



const getDegreeList = async (request, response) => {



  const sqlQuery = 'SELECT degree_id, degree_name FROM degree_master WHERE delete_flag = 0';



  connection.query(sqlQuery, (err, results) => {

    if (err) {

      console.error('Error fetching Degree data:', err);

      return response.status(200).json({

        success: false,

        msg: languageMessages.internalServerError,

      });

    }

    // var school = results.school_name;



    return response.status(200).json({

      success: true,

      degree: results,

    });

  });

}



const getPrivacy = async (request, response) => {

  const sqlQuery = 'SELECT content FROM content_master WHERE content_type = 1 AND delete_flag = 0';



  connection.query(sqlQuery, (err, results) => {

    if (err) {

      console.error('Error fetching content:', err);

      return response.status(200).json({

        success: false,

        msg: 'Internal Server Error',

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

  try{



    if( !user_id)

    {

      return response.status(200).json({

        success: false,

        message: languageMessages.msg_empty_otp,

        key: 1

      })

    }

  const sqlQuery = 'SELECT ranking_user_id, first_name, last_name FROM ranking_master WHERE delete_flag = 0 and user_id = ?';



  connection.query(sqlQuery,  [user_id], (err, results) => {

    if (err) {

      console.error('Error fetching People data:', err);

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

}catch(err)

{

  return response.status(200).json({

    success: false,

    message: languageMessages.internalServerError,

    key: 7,

  })

}



}





const login = async (request, response) => {

  try {

    const { school_id, email, otp } = request.body;



    console.log("School id ", school_id);

    console.log("Email ", email);

    console.log("OTP ", otp);



    if (!school_id) {

      return response.status(200).json({

        success: false,

        msg: languageMessages.msg_empty_param,

        key: "school_id",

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



    connection.query(checkSchoolSql, [school_id], (err, schoolResult) => {

      if (err) {

        return response.status(200).json({

          success: false,

          msg: languageMessages.internalServerError,
          error:err.message,

          key: 1,

        });

      }



      if (schoolResult.length == 0) {

        return response.status(200).json({

          success: false,

          msg: 'data not found',


          key: 2,

        });

      }



      const checkEmailSql =

        "SELECT user_id, school_id, active_flag, otp_verify, name FROM user_master WHERE email = ? AND delete_flag = 0";

      connection.query(checkEmailSql, [email], (error, result) => {

        if (error) {

          return response.status(200).json({

            success: false,

            msg: languageMessages.internalServerError,
            error:error.message,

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



        const checkOTPSql =

          "SELECT user_id FROM user_master WHERE email = ? AND otp = ? AND delete_flag = 0";

        connection.query(checkOTPSql, [email, otp], (error, otpResult) => {

          if (error) {

            return response.status(200).json({

              success: false,

              msg: languageMessages.internalServerError,
              error:error.message,

              key: 6,

            });

          }



          if (otpResult.length == 0) {

            return response.status(200).json({

              success: false,

              msg: languageMessages.wrongotp,

              key: 'otp',

            });

          }



          const updateOtpSql =

            "UPDATE user_master SET otp_verify = 1, updatetime = NOW() WHERE email = ?";

          connection.query(updateOtpSql, [email], (error) => {

            if (error) {

              return response.status(200).json({

                success: false,

                msg: languageMessages.internalServerError,
                error:error.message,

                key: 8,

              });

            }



            // Generate JWT token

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

          });

        });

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







// const ranknow = async (request, response) => {
//  const {

//     user_id,

//     school_id,
    
//     degree_id,

//     first_name,

//     last_name,

//     ranking_yourself,

//     gender,


//     class_year,

//     sameschool,

//     ratingOne,

//     ratingTwo,

//     ratingThree,

//     ratingFour,

//     ratingFive,

//     ratingSix,

//     ratingSeven,

//     minoritygroup,



//   } = request.body;





//   try {
//      const query = `INSERT INTO ranking_master (

//         user_id, school_id, degree_id, first_name, last_name, ranking_yourself, gender,  class_year,  same_school,

//         critical_thinking_skill, professional_skill, team_skill,

//         motivation_skill, leadership_skill, company_person, want_this_student,check_minority_group,

//         delete_flag, createtime, updatetime) 

//      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW(), NOW())`;

//   const values = [

//       user_id,

//       school_id,
      
//       degree_id,

//       first_name,

//       last_name,

//       ranking_yourself,

//       gender,

//       class_year,

//       sameschool,

//       ratingOne,

//     ratingTwo,

//     ratingThree,

//     ratingFour,

//     ratingFive,

//     ratingSix,

//     ratingSeven,

//     minoritygroup,



//      ]

//      connection.query(query, values, async(err, result) => {

//       if (err) {

//         return response.status(200).json({

//           success: false,

//           msg: languageMessages.internalServerError,

//           error: err.message,

//         });

//       }

//       if (result.affectedRows > 0) {

//         return response.status(200).json({

//           success: true,

//           msg: "Data inserted successfully",

//           result: result,

//         });

//       }



//         console.log(result);

//      })

//   }

//   catch (error) {

//     return response.status(200).json({

//       success: false,

//       msg: languageMessages.internalServerError,

//       error: error.message,

//       key: "10",

//     });

//   }

// };


const ranknow = async (request, response) => {
    const {
        user_id,
        school_id,
        degree_id,
        first_name,
        last_name,
        ranking_yourself,
        gender,
        class_year,
        sameschool,
        ratingOne,
        ratingTwo,
        ratingThree,
        ratingFour,
        ratingFive,
        ratingSix,
        ratingSeven,
        minoritygroup,
    } = request.body;

    try {
        // Step 1: Check if user has already been ranked
        const checkQuery = `
            SELECT COUNT(*) AS count
            FROM ranking_master
            WHERE user_id = ? AND first_name = ? AND last_name = ? AND delete_flag = 0
        `;

        connection.query(checkQuery, [user_id, first_name, last_name], (err, result) => {
            if (err) {
                return response.status(200).json({
                    success: false,
                    msg: languageMessages.internalServerError,
                    error: err.message,
                });
            }

            if (result[0].count > 0) {
                // User already ranked, send response
                return response.status(200).json({
                    success: false,
                    msg: "You have already ranked this user.",
                });
            } else {
                // Step 2: If not ranked, proceed with inserting the data
                const query = `
                    INSERT INTO ranking_master (
                        user_id, school_id, degree_id, first_name, last_name, ranking_yourself, gender, class_year, same_school,
                        critical_thinking_skill, professional_skill, team_skill, motivation_skill, leadership_skill, company_person,
                        want_this_student, check_minority_group, delete_flag, createtime, updatetime
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW(), NOW())
                `;

                const values = [
                    user_id,
                    school_id,
                    degree_id,
                    first_name,
                    last_name,
                    ranking_yourself,
                    gender,
                    class_year,
                    sameschool,
                    ratingOne,
                    ratingTwo,
                    ratingThree,
                    ratingFour,
                    ratingFive,
                    ratingSix,
                    ratingSeven,
                    minoritygroup,
                ];

                // Step 3: Insert the new ranking record
                connection.query(query, values, async (err, result) => {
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
        });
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



  // Debugging log

  console.log('Received ranking_user_id:', ranking_user_id);



  if (!ranking_user_id) {

    return response.status(200).json({

      success: false,

      msg: 'ranking_user_id is required',

    });

  }



  const sqlQuery = `
  SELECT 
    rm.user_id, 
    rm.school_id, 
    rm.first_name, 
    rm.last_name, 
    rm.gender, 
    rm.school_name, 
    rm.degree, 
    rm.class_year, 
    rm.same_school, 
    rm.critical_thinking_skill, 
    rm.professional_skill, 
    rm.team_skill, 
    rm.motivation_skill, 
    rm.leadership_skill, 
    rm.company_person, 
    rm.want_this_student, 
    rm.check_minority_group, 
    sm.school_name,
    dm.degree_name -- Fetch degree_name from degree_master
  FROM 
    ranking_master rm 
  JOIN 
    school_master sm ON rm.school_id = sm.school_id
  JOIN 
    degree_master dm ON rm.degree_id = dm.degree_id -- Join with degree_master table using degree_id
  WHERE 
    rm.ranking_user_id = ? 
    AND sm.delete_flag = 0
    AND rm.delete_flag = 0
`;





  console.log('Executing SQL Query:', sqlQuery); // Log query for debugging



  connection.query(sqlQuery, [ranking_user_id], (err, results) => {

    if (err) {

      console.error('Error fetching ranking details:', err);

      return response.status(200).json({

        success: false,

        msg: 'Internal Server Error',

      });

    }



    if (results.length === 0) {

      return response.status(200).json({

        success: false,

        msg: 'No data found for the given ranking_user_id',

      });

    }



    console.log('Query Results:', results); // Debugging log



    return response.status(200).json({

      success: true,

      data: results[0], // Return the first (and only) record

      

    });

  });

};



const updateRanking = async (request, response) => {



  const { ranking_user_id } = request.params;



  // console.log(ranking_user_id)

  const {

    user_id,

    school_id,

    first_name,

    last_name,

    ranking_yourself,

    gender,

    class_year,

    sameschool,

    ratingOne,

    ratingTwo,

    ratingThree,

    ratingFour,

    ratingFive,

    ratingSix,

    ratingSeven,

    minoritygroup,



  } = request.body;



  if (!ranking_user_id) {

    return response.status(200).json({

      success: false,

      msg: 'ranking_user_id is required',

    });

  }



  const sqlQuery = `

  UPDATE ranking_master SET 

      first_name = ?, 

      last_name = ?, 

      ranking_yourself = ?, 

      gender = ?, 

      class_year = ?, 

      same_school = ?, 

      critical_thinking_skill = ?, 

      professional_skill = ?, 

      team_skill = ?, 

      motivation_skill = ?, 

      leadership_skill = ?, 

      company_person = ?, 

      want_this_student = ?, 

      check_minority_group = ?, 

      delete_flag = 0, 

      updatetime = NOW()

  WHERE user_id = ? and ranking_user_id=?

`;





const values = [

  first_name,

  last_name,

  ranking_yourself,

  gender,

  class_year,

  sameschool,

  ratingOne,

  ratingTwo,

  ratingThree,

  ratingFour,

  ratingFive,

  ratingSix,

  ratingSeven,

  minoritygroup,

  user_id,

  ranking_user_id,



];





  connection.query(sqlQuery, values, (err, result) => {

    if (err) {

      console.error('Error updating ranking:', err);

      return response.status(200).json({

        success: false,

        msg: 'Internal Server Error',

        error: err.message,

      });

    }



    if (result.affectedRows === 0) {

      return response.status(200).json({

        success: false,

        msg: 'No record found or nothing to update',

      });

    }



    return response.status(200).json({

      success: true,

      msg: 'Ranking updated successfully',

    });

  });

};


const generateOTP = () => {

  return Math.floor(1000 + Math.random() * 9000); // Generates a number between 1000 and 9999

};


const sendOtp = async (request, response) => {

  const { email } = request.body;



  if (!email) {

    return response.status(200).json({

      success: false,

      msg: languageMessages.msg_empty_param,

      key: "email",

    });

  }



  try {

    const query1 = "SELECT email, active_flag FROM user_master WHERE delete_flag = 0 AND email = ?";

    connection.query(query1, [email], (checkError, checkSuccess) => {

      if (checkError) {

        return response.status(200).json({

          success: false,

          msg: languageMessages.internalServerError,

          key: "1",

        });

      }


      console.log(checkSuccess);



      if (checkSuccess.length > 0 && email === checkSuccess[0].email) {

          if(checkSuccess[0].active_flag === 1)

          {

              handleExistingUser(email, response);

          }

        

      } else {

        handleNewUser(email, response);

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

  const query = "SELECT user_id, active_flag FROM user_master WHERE delete_flag = 0 AND email = ?";



  connection.query(query, [email], async (queryError, queryResult) => {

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



    // const otp = 1234; // Replace with random OTP generation logic

    const otp = generateOTP();

    const userId = queryResult[0].user_id;



    await sendOtpEmail(email, otp);



    const updateQuery = "UPDATE user_master SET otp = ?, updatetime = NOW() WHERE email = ? AND delete_flag = 0";

    connection.query(updateQuery, [otp, email], (updateError) => {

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

        user_id: userId


      });

    });

  });

};



const handleNewUser = (email, response) => {

//   const otp = 1234; // Replace with random OTP generation logic

  const otp = generateOTP();


  sendOtpEmail(email, otp);



  const insertQuery = "INSERT INTO user_master (email, otp, createtime) VALUES (?, ?, NOW())";

  connection.query(insertQuery, [email, otp], (insertError) => {

    if (insertError) {

      console.error("Database error:", insertError);

      return response.status(200).json({

        success: false,

        msg: languageMessages.otpsendUnSuccess,

        key: "4",

      });

    }



    const selectQuery = "SELECT user_id FROM user_master WHERE email = ?";

    connection.query(selectQuery, [email], (selectError, selectResult) => {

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

        key: "6",

        user_id: selectResult[0].user_id,

      });

    });

  });

};



const sendOtpEmail = async (email, otp) => {

  const app_name = languageMessages.APP_NAME_WEBSERVISE;

  const message = languageMessages.cinemaOtp;

  const subject = languageMessages.otpVerifyMessage;

  const title = languageMessages.titleSignup;

  const app_logo = languageMessages.APP_LOGO_WEBSERVISE;



await mailer(email, app_name, message, subject, title, app_logo, otp);
  


};





// Optional API

const school = async (request, response) => {

  const { school_name, mysql_time } = request.body;



  try {

    if (!school_name) {

      return response.status(200).json({

        success: false,

        msg: "Fill the School Name",

        key: "school_name",

      })

    }



    const query = `INSERT INTO school_master (school_name, mysql_time, create_time, update_time) VALUES (?, ?, NOW(6), NOW(6))`;



    connection.query(query, [school_name, mysql_time], (err, result) => {

      if (err) {

        return response.status(200).json({

          success: false,

          error: 'Database error',

          err: message.err

        });

      } else {

        response.status(200).json({

          success: true,

          message: 'School created',

          id: result.insertId

        });

      }

    });

  } catch (err) {

    return response.status(200).json({

      success: false,

      msg: languageMessages.internalServerError,

      err: message.err,

    })

  }

}





const getPreviouslyRatedStudents = async (request, response) => {
  const { school_id, class_year } = request.query;

  console.log('School ID:', school_id);
  console.log('Class Year:', class_year);

  try {
    if (!school_id || !class_year) {
      return response.status(200).json({
        success: false,
        message: 'Both school_id and class_year are required',
        key: 1
      });
    }

    const sqlQuery = `
      SELECT DISTINCT 
        ranking_user_id as id,
        first_name,
        last_name,
        CONCAT(first_name, ' ', last_name) as full_name
      FROM ranking_master 
      WHERE delete_flag = 0 
        AND school_id = ? 
        AND class_year = ?
      ORDER BY first_name, last_name
    `;

    connection.query(sqlQuery, [school_id, class_year], (err, results) => {
      if (err) {
        console.error('Error fetching previously rated students:', err);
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
    });
  } catch (err) {
    return response.status(200).json({
      success: false,
      message: languageMessages.internalServerError,
      key: 7,
    });
  }
};

const getRankfinalDetails = async (request, response) => {

  const { user_id } = request.body; // Get the ID from request parameters



  if (!user_id) {

    return response.status(200).json({

      success: false,

      msg: 'user_id is required',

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



  console.log('Executing SQL Query:', sqlQuery); // Log query for debugging



  connection.query(sqlQuery, [user_id], (err, results) => {

    if (err) {

      console.error('Error fetching ranking details:', err);

      return response.status(500).json({

        success: false,

        msg: 'Internal Server Error',

      });

    }



    if (results.length === 0) {

      return response.status(404).json({

        success: false,

        msg: 'No data found for the given ranking_user_id',

      });

    }



    console.log('Query Results:', results); 

    return response.status(200).json({

      success: true,

      data: results[0], // Return the first (and only) record

      

    });

  });

};



// *****************************************Frontend API'S End Now*********************************************************************************



const showUserList = async (request, response) => {

  

  try{

    const sqlQuery = 'SELECT  user_id, email, active_flag, createtime FROM user_master WHERE delete_flag = 0';



  connection.query(sqlQuery, (err, results) => {

    if (err) {

      console.error('Error fetching User data:', err);

      return response.status(200).json({

        success: false,

        msg: languageMessages.internalServerError,

      });

    }

   if(results.length > 0)

   {

    return response.status(200).json({

      success: true,

      data: results,

      

    });

   }

  });}catch(error){

    return response.status(200).json({

      success: false,

      messages: languageMessages.internalServerError,

      key: 2,

    })

  }



}



const showSchoolList = async (request, response) => {



  try{

    const sqlQuery = 'SELECT  school_id, school_name, create_time FROM school_master WHERE delete_flag = 0';



  connection.query(sqlQuery, (err, results) => {

    if (err) {

      console.error('Error fetching User data:', err);

      return response.status(200).json({

        success: false,

        msg: languageMessages.internalServerError,

      });

    }

   if(results.length > 0)

   {

    return response.status(200).json({

      success: true,

      data: results,

      

    });

   }

  });}catch(error){

    return response.status(200).json({

      success: false,

      messages: languageMessages.internalServerError,

      key: 2,

    })

  }



}



const addNewSchool = async (request, response) => {

  try {

    const { school_name } = request.body;



    // Validate input

    if (!school_name ) {

      return response.status(200).json({

        success: false,

        msg: languageMessages.msg_empty_param,

      });

    }



    const sqlQuery = 'INSERT INTO school_master (school_name, create_time, delete_flag) VALUES (?, NOW(), 0)';



    connection.query(sqlQuery, [school_name], (err, results) => {

      if (err) {

        console.error('Error adding new school:', err);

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

    console.error('Unexpected error:', error);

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





// Admin API

  showUserList,

  showSchoolList,

  addNewSchool,

}











// sendOtp = async (request, response) => {

  //   const {  school_id, email } = request.body;

    

  //   if (!school_id) {

  //     return response.status(200).json({

  //       success: false,

  //       msg: languageMessages.msg_empty_param,

  //     });

  //   }

  

  //   if (!email) {

  //     return response.status(200).json({

  //       success: false,

  //       msg: languageMessages.msg_empty_param,

  //     });

  //   }

  

  //   // Generate a 6-digit OTP

  //   const otp_verify = Math.floor(100000 + Math.random() * 900000);

  

  //   // Save OTP to the database

  //   const sqlQuery = `INSERT INTO user_master (email, otp_verify, createtime) VALUES (?, ?, NOW())`;

  

  //   connection.query(sqlQuery, [email, otp_verify], async (err) => {

  //     if (err) {

  //       console.error('Database error:', err);

  //       return response.status(200).json({

  //         success: false,

  //         msg: languageMessages.otpsendUnSuccess,

  //         error: err.message,

  //       });

  //     }

  

  //     // Send OTP via email

  //     const transporter = nodemailer.createTransport({

  //       service: 'Gmail',

  //       auth: {

  //         user: process.env.EMAIL_USER, 

  //         pass: process.env.EMAIL_PASSWORD, 

  //       },

  //     });

  

  //     const mailOptions = {

  //       from: process.env.EMAIL_USER,

  //       to: email,

  //       subject: 'Your OTP Code',

  //       text: `Your OTP code is: ${otp_verify}`,

  //     };

  

  //     try {

  //       await transporter.sendMail(mailOptions);

  //       return response.status(200).json({

  //         success: true,

  //         msg: languageMessages.otpsend,

  //       });

  //     } catch (error) {

  //       console.error('Email error:', error);

  //       return response.status(500).json({

  //         success: false,

  //         msg: languageMessages.FailedtosendOTP,

  //         error: error.message,

  //       });

  //     }

  //   });

  // };