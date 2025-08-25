const connection = require("../db/config");

const messages = require("../language_messages");

const languageMessages = require("../language_messages");

// const { use } = require("../routes/router");

const { mailer } = require('./mailer');

const nodemailer = require('nodemailer');

const jwt = require('jsonwebtoken');

const { request, response } = require("express");

const secretKey = "T8@4fP!g7z1K^mW9b@uD#hV5R2tLx3Q";

// const bcrypt = require('bcrypt');
const crypto = require('crypto');

const msg = require("../language_messages");

const uniqid = require('uniqid');

const multer = require("multer");

const path = require("path");

const ActiveDeactiveSendMail = require("../mail/mailFunction")

// const AuthModel = require("../modal/authModel");

// const CommonModel = require('../common/commonModel');

// const uploadMiddleware = multer({ storage: storage });



const moment = require('moment');



const {

    sendMail,

    mailBodyForgotPasswordData,

} = require("../mail/mailFunction");

const { mainModule } = require("process");



function md5(input) {

    return crypto.createHash('md5').update(input).digest('hex');

}

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "./webservice/Images/"); // upload save files to the image directory

    },



    filename: function (req, file, cb) {

        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);



        cb(

            null,

            file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname)

        );

    },

});



const uploadMiddleware = multer({ storage: storage });



const resetPasswordController = async (req, res) => {
    const { password } = req.body;

    try {

        if (!password) {
            return res.json({
                success: false,
                msg: "Password is required",
            });
        }

        // Hash the new password using bcrypt
        const hashedPassword = await md5(password);

        // Update the password in the database
        connection.query(
            "UPDATE user_master SET password = ?, updatetime = NOW() WHERE user_type = 0",
            [hashedPassword],
            (updateError, updateResults) => {
                if (updateError) {
                    console.error("Error updating user password:", updateError);

                    return res
                        .status(500)
                        .json({ success: false, msg: "Internal Server Error" });
                }

                if (updateResults.affectedRows === 0) {
                    return res.json({
                        success: false,
                        msg: "Failed to reset password",
                    });
                }

                return res.json({
                    success: true,
                    msg: "Password reset successfully",
                });
            }
        );
    } catch (error) {
        console.error("Unexpected error:", error);

        return res.status(500).json({
            success: false,
            msg: "Internal Server Error",
        });
    }
};









const signin = async (request, response) => {

    const { email, password, user_type } = request.body;



    // Validation

    if (!email || !password) {

        return response.status(200).json({

            success: false,

            key: 'email_or_password',

            message: languageMessages.msg_empty_param,

        });

    }



    try {

        // Check if user exists

        const sqlQuery = `SELECT user_id, email, password, user_type FROM user_master WHERE email = ? AND user_type = ? AND delete_flag = 0`;

        connection.query(sqlQuery, [email, user_type], async (err, results) => {

            if (err) {

                console.error('Error querying the database:', err);

                return response.status(200).json({

                    success: false,

                    message: languageMessages.internalServerError,

                });

            }



            if (results.length === 0) {

                return response.status(200).json({

                    success: false,

                    key: 'email',

                    message: 'Email is not registered.',

                });

            }



            const user = results[0];

            console.log("Data Fetching :", user)


            const hashedPassword = await md5(password);
            // Check Password

            // const isPasswordMatch = await bcrypt.compare(password, user.password);

            // if (!isPasswordMatch) {

            //   return response.status(200).json({

            //     success: false,

            //     key: 'password',

            //     message: 'Password is incorrect.',

            //   });

            // }



            // Generate JWT Token

            let payload = { subject: email };


            const token = jwt.sign(payload, secretKey);

              if (hashedPassword !== user.password) {

                return response.status(200).json({

                    success: false,

                    key: 'password',

                    message: 'Password is not correct',

                });

            }


            // Send Success Response

            if (hashedPassword == user.password) {

                response.status(200).json({

                    success: true,



                    data: {

                        user_arr: {

                            user_id: user.user_id,

                            user_type: user.user_type,

                            password: user.password,
                            
                            // password1: hashedPassword,
                            
                            token: token

                        },

                    },

                    message: 'Login successful.',

                });



            }



        });

    } catch (error) {

        console.error('Error during login:', error);

        response.status(200).json({

            success: false,

            message: languageMessages.internalServerError,

        });

    }

}




const forgotPasswordController = (req, res) => {

    const { email } = req.body;



    try {

        if (!email) {

            return res.json({

                success: false,

                msg: msg.msgAllFieldReqired,

                data: {},

            });

        }



        connection.query(

            "SELECT user_id, user_type FROM user_master WHERE delete_flag = 0 AND email = ? AND user_type IN(0) ", [email],

            async (error, results, fields) => {

                if (error) {

                    console.error(error);



                    return res

                        .status(500)

                        .json({ success: false, msg: msg.msgEmailNotExist });

                }



                if (!results || results.length === 0) {

                    return res.json({

                        success: false,

                        msg: msg.msgEmailPasswordNotExist,

                        data: {},

                    });

                }



                const fromName = "Ranking EyeRl";



                const subject = "Forgot Password";



                const uniqcode = uniqid(); // Generate unique identifier

                app_logo = "https://youngdecade.org//2024/ranking_eyerl/website/static/media/EyeRL.f49845d4ee3e3e633a5d.png"

                const md5Hash = crypto.createHash("md5").update(uniqcode).digest("hex");



                // const resetPassLink = `${base_admin_url}reset_password.html?uniqcode=${md5Hash}`;

                const resetPassLink = `https://meribhiapp.com/2024/ranking_eyerl/admin/reset-password`;



                const mailContent = `



                Recently a request was submitted to reset a password for your account. If this was a mistake, just ignore this email and nothing will happen.



                To reset your password, visit the following link:



               <a 
  href="${resetPassLink}" 
  style="
    float: unset; 
    width: 25%; 
    display: block; 
    margin: 26px auto 0; 
    background: #2c67c7; 
    text-align: center; 
    vertical-align: middle; 
    user-select: none; 
    border: 1px solid transparent; 
    padding: .375rem .75rem; 
    font-size: .875rem; 
    line-height: 1.5; 
    border-radius: .25rem; 
    transition: color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out; 
    color: #fff; 
    text-decoration: unset;
  ">
  Reset Password
</a>



                `;



                // Insert query to store forgot password request



                connection.query(

                    "INSERT INTO forgot_password_master (user_id, user_type, email, forgot_pass_identity, active_flag, createtime, updatetime) VALUES (?, ?, ?, ?, ?, NOW(), NOW())", [results[0].user_id, results[0].user_type, email, md5Hash, 0],

                    (error, insertResults, fields) => {

                        if (error) {

                            console.error("Error inserting forgot password request:", error);



                            return res

                                .status(500)

                                .json({ success: false, msg: msg.internalServerError });

                        }



                        let mailBody;



                        mailBody = mailBodyForgotPasswordData({

                            email,

                            fromName,

                            subject,

                            mailContent,

                            app_logo,

                            name: results[0].name,

                        });



                        // Call sendMail function



                        sendMail(email, fromName, subject, mailBody)

                            .then((response) => {

                                console.log("Email response:", response);

                            })



                            .catch((error) => {

                                console.error("Error sending email:", error);

                            });



                        return res.json({

                            success: true,

                            msg: msg.msgPasswordResetLinkSendSuccess,

                        });

                    }

                );

            }

        );

    } catch (error) {

        console.error(error);



        return res

            .status(500)

            .json({ success: false, msg: msg.internalServerError, data: {} });

    }

};









const getProfile = async (req, res) => {

    if (req === "" || !("body" in req)) {

        const record = { success: false, msg: msg.msgAllFieldReqired, key: 4 };



        return res.json(record);

    }



    const data = req.query;



    console.log("data come" + data.user_id);



    if (data === "" || !("user_id" in data) || data.user_id === "") {

        const record = { success: false, msg: msg.msgAllFieldReqired, key: 1 };



        return res.json(record);

    } else {

        try {

            const user_id = data.user_id;



            const user_details = await getUserDetails(user_id);



            const record = {

                success: true,

                msg: msg.msgDataFound,

                data: { user_arr: user_details },

            };



            return res.json(record);

        } catch (error) {

            // console.log("database error key 2",error);



            const record = { success: false, msg: msg.msgServerError, key: 2 };



            return res.json(record);

        }

    }

};





const editProfile = async (req, res) => {
    if (!req.body) {
        return res.json({ success: false, msg: msg.msgAllFieldReqired, key: 1 });
    }

    const { email, name, user_id } = req.body;

    if (!email || !name || !user_id || email === "" || name === "" || user_id === "") {
        return res.json({ success: false, msg: msg.msgAllFieldReqired, key: 1 });
    }

    try {
        // Check if user exists
        const checkUserID = await new Promise((resolve, reject) => {
            connection.query(
                'SELECT user_id FROM user_master WHERE delete_flag=0 AND user_type=0 AND profile_complete=1 AND user_id = ?',
                [user_id],
                (error, rows) => {
                    if (error) {
                        console.log("Database user check error");
                        reject(error);
                    } else {
                        resolve(rows.length > 0 ? rows[0].user_id : 0);
                    }
                }
            );
        });

        if (checkUserID === 0) {
            return res.json({ success: false, msg: msg.msgUserNotExist });
        }

        let image;
        console.log("req.file", req.file);

        // If no image is uploaded, retrieve the existing user image
        if (!req.file) {
            const userDetails = await new Promise((resolve, reject) => {
                connection.query(
                    'SELECT image FROM user_master WHERE user_id = ?',
                    [user_id],
                    (err, result) => {
                        if (err) {
                            console.log('Database error in user details get:', err);
                            reject(err);
                        }
                        if (!result || result.length === 0) {
                            resolve("NA");
                        } else {
                            resolve(result[0].image || "NA");
                        }
                    }
                );
            });
            image = userDetails;
        } else {
            image = req.file.filename; // Set the uploaded image
        }

        // Update user profile in the database
        const updateUser = await new Promise((resolve, reject) => {
            const updatetime = moment().format('YYYY-MM-DD HH:mm:ss');
            connection.query(
                'UPDATE user_master SET name = ?, email = ?,  image = ?, updatetime = ? WHERE delete_flag = 0 AND user_id = ?',
                [name, email, image, updatetime, user_id],
                (error, rows) => {
                    if (error) {
                        console.log('Database update error');
                        reject(error);
                    } else {
                        resolve(rows.affectedRows);
                    }
                }
            );
        });

        if (updateUser === 0) {
            return res.json({ success: false, msg: msg.msgProfileUpdateError });
        }

        // Fetch the updated user details
        const userDetails = await new Promise((resolve, reject) => {
            connection.query(
                'SELECT * FROM user_master WHERE user_id = ?',
                [user_id],
                (err, result) => {
                    if (err) {
                        console.log('Database error in user details get:', err);
                        reject(err);
                    }
                    if (!result || result.length === 0) {
                        resolve("NA");
                    } else {
                        const user = result[0];
                        const socialTypeArr = ['app', 'google', 'apple', 'facebook', 'twitter', 'instagram'];
                        const loginType = socialTypeArr[user.login_type];
                        const loginTypeFirst = socialTypeArr[user.login_type_first];

                        const userArr = {
                            ...user,
                            login_type: loginType,
                            login_type_first: loginTypeFirst,
                            dob_show: moment(user.dob).format('YYYY-MM-DD') || "NA",
                        };

                        resolve(userArr);
                    }
                }
            );
        });

        if (userDetails === "NA") {
            return res.json({ success: false, msg: msg.msgUserNotExist });
        }

        return res.json({
            success: true,
            msg: msg.msgProfileUpdateSuccess,
            data: { user_arr: userDetails },
            key: "11",
        });
    } catch (error) {
        console.log("Database error:", error);
        return res.json({
            success: false,
            msg: msg.msgServerError + error,
            key: 3,
            error: error,
        });
    }
}



const changePassword = (request, response) => {



    const { user_id, old_password, new_password } = request.body;



    try {



        if (!user_id) {



            return response.status(200).json({ success: false, msg: msg.msgAllFieldReqired, key: 'user_id' });



        }



        if (!old_password) {



            return response.status(200).json({ success: false, msg: msg.msgAllFieldReqired, key: 'old_password' });



        }



        if (!new_password) {



            return response.status(200).json({ success: false, msg: msg.msgAllFieldReqired, key: 'new_password' });



        }







        var sql = "SELECT user_id,active_flag FROM user_master WHERE user_id = ? and profile_complete=1 and delete_flag=0 and user_type=0";

        connection.query(sql, [user_id], async (err, info) => {



            if (err) {



                return response.status(200).json({ success: false, msg: msg.internalServerError });



            }



            if (info.length <= 0) {



                return response.status(200).json({ success: false, msg: msg.msgUserNotFound });



            }



            if (info[0].active_flag === 0) {



                return response.status(200).json({ success: false, msg: msg.msgUserNotFound, active_status: 0 });



            }







            var sqlforget = "select password from user_master where user_id = ?";



            connection.query(sqlforget, [user_id], async (err, data) => {



                if (err) {



                    return response.status(200).json({ success: false, msg: msg.internalServerError });



                } else {



                    if (data.length <= 0) {



                        return response.status(200).json({ success: false, msg: msg.msgDataNotFound });



                    }



                    var password = data[0].password;



                    const old_password_hash = await md5(old_password);;



                    if (password === old_password_hash) {



                        const new_pass = await md5(new_password);







                        var updateSql = 'UPDATE user_master SET password=?, updatetime = NOW() WHERE user_id = ? AND delete_flag = 0';



                        connection.query(updateSql, [new_pass, user_id], (err, result) => {



                            if (err) {



                                return response.status(200).json({ success: false, msg: msg.internalServerError });



                            }



                            if (result.affectedRows > 0) {





                                return response.status(200).json({ success: true, msg: msg.msgPasswordUpdateSuccess });











                            } else {



                                return response.status(200).json({ success: false, msg: msg.msgUserNotFound });



                            }



                        });



                    } else {



                        return response.status(200).json({ success: false, msg: msg.msgOldPasswordWrong });



                    }



                }



            })



        });



    } catch (error) {



        console.error("Error:", error);



        return response.status(200).json({ success: false, msg: msg.internalServerError });



    }



}



const showUserList = async (request, response) => {



    try {



        const sqlQuery = 'SELECT user_id, email, active_flag, createtime FROM user_master WHERE delete_flag = 0 AND otp_verify = 1 ORDER BY createtime DESC';




        connection.query(sqlQuery, (err, results) => {

            if (err) {

                console.error('Error fetching User data:', err);

                return response.status(200).json({

                    success: false,

                    msg: languageMessages.internalServerError,

                });

            }



            console.log('Query results:', results);



            if (results.length > 0) {

                return response.status(200).json({

                    success: true,

                    data: results,

                });

            } else {

                console.log('No data found in the database.');

                return response.status(200).json({

                    success: true,

                    data: [],

                });

            }

        });

    } catch (error) {

        return response.status(200).json({

            success: false,

            messages: languageMessages.internalServerError,

            key: error,

        })

    }



}



const ViewGetRankedUser = async (request, response) => {

    const { user_id } = request.query; // Get user_id from query parameters



    if (!user_id) {

        return response.status(400).json({

            success: false,

            msg: "User ID is required",

            key: "1",

        });

    }



    const query = `SELECT email FROM user_master WHERE delet_flag = 0 AND user_id = ?`;



    connection.query(query, [user_id], (err, results) => {

        if (err) {

            console.error('Error fetching user email:', err);

            return response.status(500).json({

                success: false,

                error: 'Internal server error'

            });

        }



        if (results.length === 0) {

            return response.status(404).json({

                success: false,

                message: 'No user found for this user_id'

            });

        }



        const email = results[0].email;

        console.log("User Email:", email);



        return response.status(200).json({

            success: true,

            email: email,

        });

    });

};



const ViewRankedPeople = async (request, response) => {
    const { user_id } = request.params;

    // Query to fetch ranking data from ranking_master
    const rankingQuery = `
    SELECT 
      rm.*, 
      um.email 
    FROM 
      ranking_master rm
    JOIN 
      user_master um 
    ON 
      rm.user_id = um.user_id
    WHERE 
      rm.user_id = ? 
      AND rm.delete_flag = 0
  `;

    connection.query(rankingQuery, [user_id], (err, rankingResults) => {
        if (err) {
            console.error('Database query error: ', err);
            return response.status(500).json({ error: 'Database query failed' });
        }

        // If ranking data is found, return it
        if (rankingResults.length > 0) {
            return response.status(200).json({
                success: true,
                data: rankingResults,
            });
        }

        // If no ranking data, query only the user_master table for email
        const userQuery = `SELECT email FROM user_master WHERE user_id = ?`;

        connection.query(userQuery, [user_id], (err, userResults) => {
            if (err) {
                console.error('Database query error: ', err);
                return response.status(500).json({ error: 'Database query failed' });
            }

            // If no user found, return 404
            if (userResults.length === 0) {
                return response.status(404).json({ message: 'No data found for the provided user_id' });
            }

            // Return only the user's email
            return response.status(200).json({
                success: true,
                data: {
                    email: userResults[0].email,
                },
            });
        });
    });
};







// const deleteUser = async(request, response) => {

//     try {

//         const { user_id } = request.params;



//         // Validate input

//         if (!user_id) {

//             return response.status(200).json({

//                 success: false,

//                 msg: languageMessages.msg_empty_param,

//             });

//         }



//         const sqlQuery = 'UPDATE user_master SET delete_flag = 1 WHERE user_id = ?';



//         connection.query(sqlQuery, [user_id], (err, results) => {

//             if (err) {

//                 console.error('Error deleting school:', err);

//                 return response.status(200).json({

//                     success: false,

//                     msg: languageMessages.internalServerError,

//                 });

//             }



//             // Check if the row was updated

//             if (results.affectedRows === 0) {

//                 return response.status(200).json({

//                     success: false,

//                     msg: languageMessages.msgDataNotFound,

//                 });

//             }



//             return response.status(200).json({

//                 success: true,

//                 msg: languageMessages.UserDeletedSuccessfully,

//             });

//         });

//     } catch (error) {

//         console.error('Unexpected error:', error);

//         return response.status(200).json({

//             success: false,

//             msg: languageMessages.internalServerError,

//         });

//     }

// };





const showSchoolList = async (request, response) => {



    try {

        const sqlQuery = 'SELECT school_id, school_name, create_time FROM school_master WHERE delete_flag = 0 ORDER BY create_time DESC';



        connection.query(sqlQuery, (err, results) => {

            if (err) {

                console.error('Error fetching User data:', err);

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

        })

    }



}



const addNewSchool = async (request, response) => {

    try {

        const { school_name } = request.body;

        // Validate input

        if (!school_name) {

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





const editSchoolName = async (request, response) => {

    try {

        const { school_id, school_name } = request.body;



        // Validate input

        if (!school_id || !school_name) {

            return response.status(200).json({

                success: false,

                msg: languageMessages.msg_empty_param,

            });

        }



        const sqlQuery = 'UPDATE school_master SET school_name = ? WHERE school_id = ? AND delete_flag = 0';



        connection.query(sqlQuery, [school_name, school_id], (err, results) => {

            if (err) {

                console.error('Error editing school name:', err);

                return response.status(500).json({

                    success: false,

                    msg: languageMessages.internalServerError,

                });

            }



            if (results.affectedRows === 0) {

                return response.status(200).json({

                    success: false,

                    msg: languageMessages.schoolNotFound,

                });

            }



            return response.status(200).json({

                success: true,

                msg: languageMessages.editSchoolSuccess,

                data: {

                    school_id,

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







const showDegreeList = async (request, response) => {



    try {

        const sqlQuery = 'SELECT degree_id, degree_name, createtime FROM degree_master WHERE delete_flag = 0 ORDER BY createtime DESC';



        connection.query(sqlQuery, (err, results) => {

            if (err) {

                console.error('Error fetching User data:', err);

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

        })

    }



}





const addNewDegree = async (request, response) => {

    try {

        const { degree_name } = request.body;



        // Validate input

        if (!degree_name) {

            return response.status(200).json({

                success: false,

                msg: languageMessages.msg_empty_param,

            });

        }

        const degreeQuery = 'SELECT degree_id FROM degree_master WHERE delete_flag = 0 and degree_name=?';
        connection.query(degreeQuery, [degree_name], (err, results) => {
            if (err) {
                console.error('Error fetching User data:', err);
                return response.status(200).json({
                    success: false,
                    msg: "Degree already exists.",
                });
            }

            if (results.length > 0) {
                return response.status(200).json({
                    success: false,
                    msg: languageMessages.internalServerError,
                });
            }

            const sqlQuery = 'INSERT INTO degree_master (degree_name, createtime, delete_flag) VALUES (?, NOW(), 0)';
            connection.query(sqlQuery, [degree_name], (err, results) => {
                if (err) {
                    console.error('Error adding new Degree:', err);
                    return response.status(200).json({
                        success: false,
                        msg: languageMessages.internalServerError,
                    });
                }
                return response.status(200).json({
                    success: true,
                    msg: languageMessages.createSchoolSuccess,
                    data: {
                        degree_id: results.insertId,
                        degree_name,
                    },
                });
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





const editDegreeName = async (request, response) => {

    try {

        const { degree_id, degree_name } = request.body;



        // Validate input

        if (!degree_id || !degree_name) {

            return response.status(200).json({

                success: false,

                msg: languageMessages.msg_empty_param,

            });

        }

        const degreeQuery = 'SELECT degree_id FROM degree_master WHERE delete_flag = 0 and degree_name=? and degree_id!=?';
        connection.query(degreeQuery, [degree_name, degree_id], (err, results) => {
            if (err) {
                console.error('Error fetching User data:', err);
                return response.status(200).json({
                    success: false,
                    msg: "Degree already exists.",
                });
            }

            if (results.length > 0) {
                return response.status(200).json({
                    success: false,
                    msg: languageMessages.internalServerError,
                });
            }

            const sqlQuery = 'UPDATE degree_master SET degree_name = ? WHERE degree_id = ? AND delete_flag = 0';



            connection.query(sqlQuery, [degree_name, degree_id], (err, results) => {

                if (err) {

                    console.error('Error editing degree name:', err);

                    return response.status(500).json({

                        success: false,

                        msg: languageMessages.internalServerError,

                    });

                }



                if (results.affectedRows === 0) {

                    return response.status(200).json({

                        success: false,

                        msg: languageMessages.degreeNotFound,

                    });

                }



                return response.status(200).json({

                    success: true,

                    msg: languageMessages.editDegreeSuccess,

                    data: {

                        degree_id,

                        degree_name,

                    },

                });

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



const showRankingList = async (request, response) => {



    try {

        const sqlQuery = `SELECT 
    rm.ranking_user_id, 
    rm.user_id, 
    rm.first_name,
    rm.last_name, 
    sm.school_name, 
    dm.degree_name, 
    rm.class_year, 
    rm.createtime
FROM 
    ranking_master rm
INNER JOIN 
    school_master sm ON rm.school_id = sm.school_id
INNER JOIN 
    degree_master dm ON rm.degree_id = dm.degree_id
WHERE 
    rm.delete_flag = 0
ORDER BY 
    rm.createtime DESC`;



        connection.query(sqlQuery, (err, results) => {

            if (err) {

                console.error('Error fetching User data:', err);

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

        })

    }



}



const getRankingUserData = async (req, res) => {
    try {
        const { ranking_user_id } = req.params;

        // Construct the SQL query with joins to get school_name and degree_name
        const sql = `
            SELECT 
                rm.user_id, 
                rm.first_name, 
                rm.last_name, 
                rm.gender, 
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
                rm.createtime, 
                sm.school_name,  -- From school_master
                dm.degree_name    -- From degree_master
            FROM ranking_master rm
            LEFT JOIN school_master sm ON rm.school_id = sm.school_id  -- Join school_master with school_id
            LEFT JOIN degree_master dm ON rm.degree_id = dm.degree_id  -- Join degree_master with degree_id
            WHERE rm.ranking_user_id = ?`;

        connection.query(sql, [ranking_user_id], (err, results) => {
            if (err) {
                console.error('Error fetching ranking user data:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Internal Server Error',
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Ranking user not found',
                });
            }

            res.status(200).json({
                success: true,
                data: results[0], // Return the first result (there should only be one)
            });
        });

    } catch (error) {
        console.error('Unexpected error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error',
        });
    }
};



const getOnlyEmail = (req, res) => {

    const user_id = req.body.user_id; // get user_id from the request body



    // Query to get the email from the user_master table

    const query = 'SELECT email FROM user_master WHERE user_id = ?';



    connection.query(query, [user_id], (err, result) => {

        if (err) {

            console.error('Error executing query: ', err);

            return res.status(500).json({ message: 'Error fetching email' });

        }



        if (result.length > 0) {

            // Return the user's email

            return res.json({

                success: true,

                msg: "data send",

                data: result[0].email,

            });

        } else {

            // If no user found

            return res.status(404).json({ message: 'User not found' });

        }

    });

};







const getContent = (req, res) => {

    const { content_type } = req.query;



    try {

        // Validate content_type

        if (!content_type) {

            return res.status(400).json({ success: false, msg: "Content type is required" });

        }



        // Query to fetch data

        const query = `

            SELECT content_id, content_type, content, content_1 

            FROM content_master 

            WHERE delete_flag = 0 AND content_type = ?

        `;



        // Execute the query

        connection.query(query, [content_type], (error, rows) => {

            if (error) {

                console.error('Error executing MySQL query:', error);

                return res.status(500).json({ success: false, msg: "Internal server error" });

            }



            // Process query result

            const contentArr = rows.length > 0

                ? rows.map(row => ({

                    content_id: row.content_id,

                    content_type: row.content_type,

                    content: row.content,

                    content_1: row.content_1

                }))

                : 'NA';



            // Return the response

            res.status(200).json({ success: true, msg: "Data found", data: contentArr });

        });

    } catch (error) {

        console.error('Error handling request:', error);

        res.status(500).json({ success: false, msg: "Internal server error" });

    }

};





const updateContent = (req, res) => {



    const { content, contentType } = req.body;



    console.log('contentType', contentType);

    console.log('content', content);



    try {



        const { content, contentType } = req.body;



        if (contentType === undefined || !content) {



            return res.status(400).json({ success: false, msg: "Content ID and content are required" });



        }



        // Perform the database update operation here



        const query = 'UPDATE content_master SET content = ? WHERE content_type = ?'



        connection.query(query, [content, contentType], (error, result) => {



            if (error) {



                console.error('Error updating content:', error);



                return res.status(500).json({ success: false, msg: msg.internalServerError });

            }





            if (result.affectedRows > 0) {

                // Content updated successfully



                return res.json({ success: true, msg: msg.msgContentUpdateSuccess });



            } else {

                // Content with the specified content_id not found



                return res.status(404).json({ success: false, msg: msg.msgContentUpdateError });



            }

        });



    } catch (error) {



        console.error('Error updating content:', error);



        res.status(500).json({ success: false, msg: msg.internalServerError });



    }



}





const editDegree = async (request, response) => {

    const { user_id, degree_id, degree_name } = request.body;



    try {

        // Check if user_id, degree_id, and degree_name are provided

        if (!user_id) {

            return response.status(200).json({ success: false, msg: "User ID is required", key: 'user_id' });

        }



        if (!degree_id) {

            return response.status(200).json({ success: false, msg: "Degree ID is required", key: 'degree_id' });

        }



        if (!degree_name) {

            return response.status(200).json({ success: false, msg: "Degree name is required", key: 'degree_name' });

        }



        // Query to check if the user exists and is active

        const userCheckSql = "SELECT user_id, active_flag FROM user_master WHERE user_id = ? AND profile_complete = 1 AND delete_flag = 0 AND user_type = 0";

        connection.query(userCheckSql, [user_id], (err, info) => {



            if (err) {

                return response.status(200).json({ success: false, msg: "Internal server error" });

            }



            // Check if the user exists

            if (info.length <= 0) {

                return response.status(200).json({ success: false, msg: "User not found" });

            }



            // Check if the user's account is active

            if (info[0].active_flag === 0) {

                return response.status(200).json({ success: false, msg: "User is not active", active_status: 0 });

            }



            // Query to check if the degree exists for this user

            const degreeCheckSql = "SELECT * FROM degree_master WHERE degree_id = ? AND user_id = ? AND delete_flag = 0";

            connection.query(degreeCheckSql, [degree_id, user_id], (err, degreeInfo) => {



                if (err) {

                    return response.status(200).json({ success: false, msg: "Internal server error" });

                }



                // Check if the degree exists for this user

                if (degreeInfo.length <= 0) {

                    return response.status(200).json({ success: false, msg: "Degree not found for this user" });

                }



                // Update the degree_name

                const updateDegreeSql = "UPDATE degree_master SET degree_name = ?, updatetime = NOW() WHERE degree_id = ? AND user_id = ? AND delete_flag = 0";

                connection.query(updateDegreeSql, [degree_name, degree_id, user_id], (err, result) => {



                    if (err) {

                        return response.status(200).json({ success: false, msg: "Internal server error" });

                    }



                    if (result.affectedRows > 0) {

                        // Degree updated successfully

                        return response.status(200).json({ success: true, msg: "Degree updated successfully" });

                    } else {

                        // No rows were affected

                        return response.status(200).json({ success: false, msg: "Degree not found or degree already updated" });

                    }



                });



            });



        });



    } catch (error) {

        console.error("Error:", error);

        return response.status(200).json({ success: false, msg: "Internal server error" });

    }

};





const deleteDegree = (req, res) => {

    try {



        degree_id = req.body.degree_id;



        const updatetime = moment().format("YYYY-MM-DD HH:mm:ss");



        const query =

            "UPDATE degree_master SET delete_flag = 1, updatetime = ? WHERE degree_id=?"; // Assuming 'keyword_master' is your table name



        connection.query(query, [updatetime, degree_id], (error, results) => {

            if (error) {

                console.error("Error updating keyword:", error);



                return res

                    .status(200)

                    .json({ success: false, msg: msg.errorDeleteCategory });

            }



            return res

                .status(200)

                .json({ success: true, msg: "Delete Degree Success" });

        });

    } catch (error) {

        console.error("Error updating keyword:", error);



        return res

            .status(500)

            .json({ success: false, msg: msg.internalServerError });

    }

};



const deleteSchool = (req, res) => {

    try {



        school_id = req.body.school_id;



        const updatetime = moment().format("YYYY-MM-DD HH:mm:ss");



        const query =

            "UPDATE school_master SET delete_flag = 1, update_time = ? WHERE school_id=?"; // Assuming 'keyword_master' is your table name



        connection.query(query, [updatetime, school_id], (error, results) => {

            if (error) {

                console.error("Error updating keyword:", error);



                return res

                    .status(200)

                    .json({ success: false, msg: "Error" });

            }



            return res

                .status(200)

                .json({ success: true, msg: "Delete School Success" });

        });

    } catch (error) {

        console.error("Error updating keyword:", error);



        return res

            .status(500)

            .json({ success: false, msg: msg.internalServerError });

    }

};



const deleteRankingUser = (req, res) => {

    try {



        ranking_user_id = req.body.ranking_user_id;



        const updatetime = moment().format("YYYY-MM-DD HH:mm:ss");



        const query =

            "UPDATE ranking_master SET delete_flag = 1, updatetime = ? WHERE ranking_user_id=?"; // Assuming 'keyword_master' is your table name



        connection.query(query, [updatetime, ranking_user_id], (error, results) => {

            if (error) {

                console.error("Error updating keyword:", error);



                return res

                    .status(200)

                    .json({ success: false, msg: "Error" });

            }



            return res

                .status(200)

                .json({ success: true, msg: "Delete Ranking User Success" });

        });

    } catch (error) {

        console.error("Error updating keyword:", error);



        return res

            .status(500)

            .json({ success: false, msg: msg.internalServerError });

    }

};





const deleteUser = (req, res) => {

    try {



        user_id = req.body.user_id;



        const updatetime = moment().format("YYYY-MM-DD HH:mm:ss");



        const query =

            "UPDATE user_master SET delete_flag = 1, updatetime = ? WHERE user_id=?"; // Assuming 'keyword_master' is your table name



        connection.query(query, [updatetime, user_id], (error, results) => {

            if (error) {

                console.error("Error updating keyword:", error);



                return res

                    .status(200)

                    .json({ success: false, msg: msg.errorDeleteCategory });

            }



            return res

                .status(200)

                .json({ success: true, msg: "Delete User Success" });

        });

    } catch (error) {

        console.error("Error updating keyword:", error);



        return res

            .status(500)

            .json({ success: false, msg: msg.internalServerError });

    }

};















// Work Addidct Night



const ViewUser = (req, res) => {

    try {

        const encodeduserId = req.params.user_id;

        console.log('encodeduserId- ' + encodeduserId);



        // Ensure decodeUserId is defined

        const userId = decodeUserId(encodeduserId);



        const userQuery = `SELECT user_id, user_type, email, password, name, dob, age,phone_code, image, gender, address, active_flag,approve_flag, profile_complete, delete_flag, createtime, about delete_reason FROM user_master  WHERE delete_flag=0 AND profile_complete=1 AND user_type=1 AND user_id=? ORDER BY user_id DESC`;



        connection.query(userQuery, [userId], (error, keywordResults) => {

            if (error) {

                console.error('Error executing MySQL query:', error);

                return res.status(500).json({ success: false, msg: msg.internalServerError });

            }



            if (keywordResults.length === 0) {

                return res.status(404).json({ success: false, msg: msg.msgUserNotFound });

            }



            const user_detail = keywordResults[0];



            // const countSaving = 'SELECT SUM(save_amount) AS total_saving FROM trip_master WHERE delete_flag=0 AND user_id=?';



            // con.query(countSaving, [userId], (error, SumResults) => {

            //     if (error) {

            //         console.error('Error executing MySQL query:', error);

            //         return res.status(500).json({ success: false, msg: msg.internalServerError });

            //     }



            //     user_detail.total_saving = SumResults[0].total_saving || 0;



            const record = { success: true, msg: 'User found', data: { user_detail } };



            res.json(record);

            // });

        });



    } catch (error) {

        console.error('Error:', error);

        res.status(500).json({ success: false, msg: msg.internalServerError });

    }

};













const getUserDetails = async (user_id) => {



    console.log('user_id', user_id);



    return new Promise((resolve, reject) => {







        connection.query('SELECT  `user_id`, `login_type`, `login_type_first`, `user_type`, `email`, `password`,  `f_name`, `l_name`, `name`, `dob`, `age`, `phone_code`,  `otp`, `otp_verify`, `image`, `gender`, `address`, `latitude`, `longitude`, `zipcode`,  `active_flag`, `approve_flag`, `profile_complete`, `language_id`, `facebook_id`, `google_id`, `twitter_id`, `instagram_id`, `apple_id`, `notification_status`, `delete_flag`, `delete_reason`, `createtime`, `updatetime`, `mysqltime`, `signup_step`, `about` FROM user_master WHERE  user_id = ?', [user_id], function (err, result, fields) {



            if (err) {



                console.log('data base error in user details get ', err)



                reject(err);



            }



            if (!result || result.length === 0) {



                resolve("NA");



            } else {





                const {

                    user_id,

                    login_type,

                    login_type_first,

                    user_type,

                    email,

                    password,

                    f_name,

                    l_name,

                    name,

                    dob,

                    age,

                    phone_code,

                    otp,

                    otp_verify,

                    image,

                    gender,

                    address,

                    latitude,

                    longitude,

                    zipcode,

                    active_flag,

                    approve_flag,

                    profile_complete,

                    language_id,

                    facebook_id,

                    google_id,

                    twitter_id,

                    instagram_id,

                    apple_id,

                    notification_status,

                    delete_flag,

                    delete_reason,

                    createtime,

                    updatetime,

                    mysqltime,

                    signup_step,

                    about

                } = result[0];







                const socialTypeArr = ['app', 'google', 'apple', 'facebook', 'twitter', 'instagram'];



                const loginType = socialTypeArr[login_type];



                const loginTypeFirst = socialTypeArr[login_type_first];







                // Check and assign default values for social IDs



                const defaultSocialId = (id) => id ? id : "NA";



                const facebookId = defaultSocialId(facebook_id);



                const googleId = defaultSocialId(google_id);



                const twitterId = defaultSocialId(twitter_id);



                const instagramId = defaultSocialId(instagram_id);



                const appleId = defaultSocialId(apple_id);







                // Handle null values for device ID and image



                // const deviceId = device_id || "NA";



                const userImage = image || "NA";







                // Handle null values for date of birth and calculate age



                let userDob = "NA";



                let userAge = 0;



                if (dob && dob !== '0000-00-00') {



                    userDob = moment(dob).format('DD-MM-YYYY');



                    userAge = moment().diff(moment(dob, 'DD-MM-YYYY'), 'years');



                }







                // Format date of birth for display



                const dobShow = moment(userDob, 'DD-MM-YYYY').format('YYYY-MM-DD');





                const userArr = {



                    user_id: user_id,



                    user_type: user_type,



                    login_type: loginType,



                    login_type_first: loginTypeFirst,



                    name: name,



                    f_name: f_name,



                    l_name: l_name,



                    // mobile: mobile,



                    phone_code: phone_code,



                    email: email,



                    password: password,



                    // username: username,



                    age: age,



                    // avatar_id: avatar_id,



                    // currect_location_permanent: currect_location_permanent,



                    about: about,



                    otp: otp,



                    otp_verify: otp_verify,



                    image: userImage,



                    profile_complete: profile_complete,



                    active_flag: active_flag,



                    approve_flag: approve_flag,



                    notification_status: notification_status,



                    delete_flag: delete_flag,



                    latitude: latitude,



                    longitude: longitude,



                    address: address,



                    facebook_id: facebookId,



                    google_id: googleId,



                    twitter_id: twitterId,



                    instagram_id: instagramId,



                    apple_id: appleId,



                    delete_reason: delete_reason,



                    createtime: createtime,



                    updatetime: updatetime,



                    signup_step: signup_step,



                    gender: gender,



                    zipcode: zipcode,



                    about_me: about,



                    // bio: bio,



                    language_id: language_id,



                    dob_show: dobShow,



                    status: false,



                };







                resolve(userArr);



            }



        });



    });







}



const activateDactivate = (req, res) => {

    try {

        const { user_id, active_flag } = req.body;



        console.log('user_id', user_id);

        console.log('active_flag', active_flag);



        // Update the active_flag in the database

        const query = 'UPDATE user_master SET active_flag = ?, updatetime = NOW() WHERE user_id = ?';

        connection.query(query, [active_flag, user_id], (error, results) => {

            if (error) {

                if (active_flag === 1) {

                    return res.status(500).json({ success: false, msg: 'Error activating user.' });

                } else {

                    return res.status(500).json({ success: false, msg: 'Error deactivating user.' });

                }

            }



            // Fetch user details from the database

            const userDetailQuery = 'SELECT name, email, active_flag FROM user_master WHERE user_id = ?';

            connection.query(userDetailQuery, [user_id], (userError, userResults) => {

                if (userError || !userResults.length) {

                    console.error('Error fetching user details:', userError);

                    return res.status(500).json({ success: false, msg: 'Internal server error.' });

                }



                const { active_flag } = userResults[0];



                if (active_flag === 1) {

                    return res.status(200).json({ success: true, msg: 'User activated successfully.' });

                } else {

                    return res.status(200).json({ success: true, msg: 'User deactivated successfully.' });

                }

            });

        });

    } catch (error) {

        console.error('Error handling request:', error);

        return res.status(500).json({ success: false, msg: 'Internal server error.', error: error.message });

    }

};







// const md5 = async (password) => {



//     const hash = crypto.createHash('md5');



//     hash.update(password);



//     return hash.digest('hex');



// }



// const dateFormate = async(date)  => {



//     return moment(date).format('DD MMMM YYYY, HH:mm')





// }



const getTotalUser = (req, res) => {

    // SQL query to get total number of users

    const query = 'SELECT COUNT(*) AS total_users FROM user_master WHERE delete_flag = 0 AND otp_verify = 1';



    // Execute the query

    connection.query(query, (err, results) => {

        if (err) {

            console.error('Error executing query:', err);

            return res.status(500).json({ error: 'Database error' });

        }



        // Return the total user count

        const totalUsers = results[0].total_users;

        res.json({ total_users: totalUsers });

    });

}



const getTotalSchool = (req, res) => {

    // SQL query to get total number of users

    const query = 'SELECT COUNT(*) AS total_school FROM school_master WHERE delete_flag = 0';



    // Execute the query

    connection.query(query, (err, results) => {

        if (err) {

            console.error('Error executing query:', err);

            return res.status(500).json({ error: 'Database error' });

        }



        // Return the total user count

        const totalSchool = results[0].total_school;

        res.json({ total_school: totalSchool });

    });

}



const getTotalDegree = (req, res) => {

    // SQL query to get total number of users

    const query = 'SELECT COUNT(*) AS total_degree FROM degree_master WHERE delete_flag = 0';



    // Execute the query

    connection.query(query, (err, results) => {

        if (err) {

            console.error('Error executing query:', err);

            return res.status(500).json({ error: 'Database error' });

        }



        // Return the total user count

        const totalDegree = results[0].total_degree;

        res.json({ total_degree: totalDegree });

    });

}



const getTotalRanking = (req, res) => {

    // SQL query to get total number of users

    const query = 'SELECT COUNT(*) AS total_ranking FROM ranking_master WHERE delete_flag = 0';



    // Execute the query

    connection.query(query, (err, results) => {

        if (err) {

            console.error('Error executing query:', err);

            return res.status(500).json({ error: 'Database error' });

        }



        // Return the total user count

        const totalRanking = results[0].total_ranking;

        res.json({ total_ranking: totalRanking });

    });

}



// const resetPasswordController = (req, res) => {
//   const { password } = req.body;

//   try {
//     // Check for missing fields

//     if (!password) {
//       return res.json({
//         success: false,
//         msg: msg.msgAllFieldReqired,
//         data: {},
//       });
//     }

//     // const hashedPassword = md5(password);

//     con.query(
//       "UPDATE user_master SET password = ?, updatetime = ? WHERE user_type = 0",
//       [password, new Date()],
//       (updateError, updateResults) => {
//         if (updateError) {
//           console.error("Error updating user password:", updateError);

//           return res
//             .status(500)
//             .json({ success: false, msg: msg.internalServerError });
//         }

//         if (updateResults.affectedRows === 0) {
//           return res.json({
//             success: false,
//             msg: msg.errorResetPassword,
//             data: {},
//           });
//         }

//         return res.json({
//           success: true,
//           msg: msg.ResetPasswordSuccessfully,
//         });
//       }
//     );


//   } catch (error) {
//     console.error("Unexpected error:", error);

//     return res
//       .status(500)
//       .json({ success: false, msg: msg.internalServerError, data: {} });
//   }
// };



const getSchoolYearDegree = async (request, response) => {

    try {
        const getSchoolsQuery = "SELECT school_id,school_name FROM school_master WHERE delete_flag = 0";
        const getDegreesQuery = "SELECT degree_id,degree_name FROM degree_master WHERE delete_flag = 0";

        // Execute both queries
        connection.query(getSchoolsQuery, (err, schoolsResult) => {
            if (err) {
                return response.status(200).json({ success: false, msg: languageMessages.internalServerError, error: err });
            }

            connection.query(getDegreesQuery, (err, degreesResult) => {
                if (err) {
                    return response.status(200).json({ success: false, msg: languageMessages.internalServerError, error: err });
                }


                response.status(200).json({
                    success: true,
                    schools: schoolsResult,
                    degrees: degreesResult,
                });
            });
        });

    } catch (error) {
        res.status(200).json({ success: false, msg: languageMessages.internalServerError, error });
    }
}




// Search API
const getdegreeSchoolSearch = async (req, res) => {

    let { class_year, school_name, degree_name } = req.body;
    try {

        let where='';
        if (school_name) {
            where += ` AND rm.school_id='${school_name}'`;
        }
        if (degree_name) {
            where += ` AND rm.degree_id='${degree_name}'`;
        }
        if (class_year) {
            where += ` AND rm.class_year='${class_year}'`;
        }

        const sqlQuery = `SELECT 
    rm.ranking_user_id, 
    rm.user_id, 
    rm.first_name,
    rm.last_name, 
    sm.school_name, 
    dm.degree_name, 
    rm.class_year, 
    rm.createtime
FROM 
    ranking_master rm
INNER JOIN 
    school_master sm ON rm.school_id = sm.school_id
INNER JOIN 
    degree_master dm ON rm.degree_id = dm.degree_id
WHERE 
    rm.delete_flag = 0 ${where}
ORDER BY 
    rm.createtime DESC`;
   
    


        connection.query(sqlQuery, (err, results) => {

            if (err) {

                console.error('Error fetching User data:', err);

                return res.status(200).json({

                    success: false,

                    msg: languageMessages.internalServerError,

                });

            }

            if (results.length > 0) {

                return res.status(200).json({

                    success: true,

                    data: results,



                });

            }else{
            return res.status(200).json({

                success: true,

                data: [],



            });
        }

        });

    } catch (error) {

        return res.status(200).json({

            success: false,

            messages: languageMessages.internalServerError,

            key: 2,

        })

    }
};











module.exports = {

    uploadMiddleware,

    signin,

    forgotPasswordController,

    getProfile,

    editProfile,

    changePassword,

    showUserList,

    ViewGetRankedUser,

    deleteUser,

    showSchoolList,

    addNewSchool,

    editSchoolName,

    getOnlyEmail,



    showDegreeList,

    addNewDegree,

    editDegreeName,

    showRankingList,

    getRankingUserData,

    getContent,

    updateContent,

    deleteDegree,

    deleteSchool,

    deleteRankingUser,

    activateDactivate,

    ViewRankedPeople,

    getTotalUser,

    getTotalSchool,

    getTotalDegree,

    getTotalRanking,

    resetPasswordController,

    getSchoolYearDegree,

    getdegreeSchoolSearch,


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