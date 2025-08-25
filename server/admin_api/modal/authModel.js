require('dotenv').config();
const moment = require('moment');
const crypto = require('crypto');
const con = require('../db');
const { query } = require('express');



module.exports = {

    //================ check email function start ============================   

    async checkUserEmail(data) {
        return new Promise((resolve, reject) => {
            const { email } = data;
            // console.log(data)
            con.query('SELECT user_id FROM user_master WHERE delete_flag=0 AND user_type=0 AND profile_complete=1 and email=?', [email], (error, rows) => {
                if (error) {
                    console.log("Database email check error ", error)
                    
                    reject(error);     // Reject the promise with the error
                } else {
                    if (rows.length > 0) {
                        //email exist, resolve with user_id
                        resolve(rows[0].user_id); //resolved with user_id
                    }
                    else {
                        resolve(0);
                    }
                }
            });
        });
    },
    //========================================== check email and password function start =========================================
    
    async checkUserEmailPassword(email, password) {
        return new Promise((resolve, reject) => {
            con.query('SELECT user_id,email,name,user_type,profile_complete,otp_verify,image FROM user_master WHERE delete_flag=0 AND user_type=0 AND profile_complete=1 AND email = ? and BINARY password = ? ', [email, password], (error, rows) => {
                if (error) {

                    console.log('database email password check error', error);

                    reject(error);

                }
                else {

                    if (rows.length > 0) {



                        resolve(rows[0].user_id); // Resolve with user_id

                    } else {



                        resolve(0);

                    }

                }
            });
        });
    },

   //================ check User function start ============================
    async checkUser(data) {
        return new Promise((resolve, reject) => {
            const { user_id } = data;
            // console.log(data)

            con.query('SELECT user_id FROM user_master where delete_flag= 0 and user_type=0 and profile_complete=1 and user_id = ?', [user_id], (error, rows) => {
                if (error) {

                    console.log('database user check error ')

                    reject(error);       // Reject the promise with the error

                }
                else {

                    if (rows.length > 0) {

                        // Email exists, resolve with user_id

                        resolve(rows[0].user_id); // Resolve with user_id

                    } else {

                        // Email does not exist, resolve with 0

                        resolve(0);       // Resolve with 0

                    }

                }
            });
        });
},
 //================ update User profile function start ============================



 async updateUserProfile(email, name, mobile, user_id, image) {

    return new Promise((resolve, reject) => {

        const updatetime = moment().format('YYYY-MM-DD HH:mm:ss');



        con.query('UPDATE user_master SET name = ?, email = ?,mobile=?,image=?,updatetime=? WHERE delete_flag=0 and  user_id = ? ', [name, email, mobile, image, updatetime, user_id], (error, rows) => {

            if (error) {

                console.log('database user check error ')

                reject(error);       // Reject the promise with the error

            } else {

                if (rows.affectedRows > 0) {

                    // Email exists, resolve with user_id

                    resolve(rows.affectedRows); // Resolve with user_id

                } else {

                    // Email does not exist, resolve with 0

                    resolve(0);       // Resolve with 0

                }

            }

        });

    });



    },
 
  //================ update  User password function start ============================



  async updateUserPassword(password, user_id) {

    return new Promise((resolve, reject) => {

        const updatetime = moment().format('YYYY-MM-DD HH:mm:ss');



        con.query('UPDATE user_master SET password = ?,updatetime=? WHERE delete_flag=0 and  user_id = ? ', [password, updatetime, user_id], (error, rows) => {

            if (error) {

                console.log('database user check error ')

                reject(error);       // Reject the promise with the error

            } else {

                if (rows.affectedRows > 0) {

                    // Email exists, resolve with user_id

                    resolve(rows.affectedRows); // Resolve with user_id

                } else {

                    // Email does not exist, resolve with 0

                    resolve(0);       // Resolve with 0

                }

            }

        });

    });



    },
  
    //================ check checkUserOldPassword function start ============================
  
    async checkUserOldPassword(oldpassword, user_id) {
        return new Promise((resolve, reject) => {
          

        con.query('SELECT user_id FROM user_master where delete_flag= 0 and user_type=0 and profile_complete=1 and BINARY password = ? and user_id = ?', [oldpassword, user_id], (error, rows) => {

                if (error) {

                    console.log('database user check old pass error ')

                    reject(error);       // Reject the promise with the error

                } else {

                    if (rows.length > 0) {

                        // Email exists, resolve with user_id

                        resolve(1); // Resolve with user_id

                    } else {

                        // Email does not exist, resolve with 0

                        resolve(0);       // Resolve with 0

                    }

                }

            });
        });
    },
    
    //========================================== =======================================

    async insertSendEmail(email, user_id) {
        
        return new Promise((resolve, reject) => {
            const updatetime = moment().format('YYYY-MM-DD HH:mm:ss');

            const createtime = moment().format('YYYY-MM-DD HH:mm:ss');

            const user_type = 0;
            const active_flag = 1;

            const forgot_pass_identity = crypto.randomBytes(20).toString('hex');


            query = 'INSERT INTO forgot_password_master (user_type,email,user_id,active_flag,forgot_pass_identity,updatetime,createtime) VALUES (?,?,?,?,?,?,?)';

            con.query(query, [user_type, email, user_id, active_flag, forgot_pass_identity, updatetime, createtime], (error, rows) => {
                if (error) {

                    console.log('database update faq_id error ')

                    reject(error);       // Reject the promise with the error

                }
                else {

                    if (rows.affectedRows > 0) {

                        // Email exists, resolve with user_id

                        resolve(rows.insertId); // Resolve with user_id

                    } else {

                        // Email does not exist, resolve with 0

                        resolve(0);       // Resolve with 0

                    }

                }
            });
        });

    },

    async isForgotPasswordTokenValid(token) {
        const result = await db.query('SELECT * FROM forgot_password_master WHERE forgot_pass_identity = ?', [token]);

        if (result.length === 0) {

            return false; //Token not found
        }

        const expirationTime = moment(result[0].expiration_time);

        return expirationTime.isAfter(moment()); // Check if expiration time is in the future

    }

};