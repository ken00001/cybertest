const sgMail = require('@sendgrid/mail');
var moment = require("moment");

// Configure SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY || 'your-sendgrid-api-key-here');



// SendGrid email function
async function mailer(email, app_name, message, Subject, title, app_logo, otp) {
    
    // Debug logging
    console.log('Mailer called with parameters:');
    console.log('Email:', email);
    console.log('App Name:', app_name);
    console.log('Message:', message);
    console.log('Subject:', Subject, 'Type:', typeof Subject);
    console.log('Title:', title);
    console.log('OTP:', otp);
    
    // Email configuration from environment variables
    const mailFrom = process.env.SENDGRID_FROM_EMAIL || 'ehud@popyli.com';
    const mailFromName = process.env.SENDGRID_FROM_NAME || app_name;
    
    // SendGrid message object
    const msg = {
        to: email,
        from: {
            email: mailFrom,
            name: mailFromName
        },
        subject: (Subject && typeof Subject === 'string') ? Subject : "OTP Verification Code",
        html: `<!DOCTYPE html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
            <title>Welcome to 'Ranking PopyLi'</title>
        </head>
    
        <body style="margin: 0;	padding: 0; background-color:#ECEFF1; font-size:13px; color:#444; font-family:Arial, Helvetica, sans-serif;	padding-top:70px; padding-bottom:70px;">
            <table  cellspacing="0" cellpadding="0" align="center" width="768" class="outer-tbl" style="margin:0 auto;">
            <tr>
                <td class="pad-l-r-b" style="background-color:#ECEFF1; padding:0 70px 40px;">
                    <table cellpadding="0" cellspacing="0" class="full-wid">
                    </table>
                <table cellpadding="0" cellspacing="0"  style="width:100%; background-color:#FFFFFF; border-radius:4px;box-shadow:0 0 20px #ccc;margin-top:40px">
            <tr>
            <td>
                <table border="0" style="margin:0; width:100%" cellpadding="0" cellspacing="0">
                    <tr>
                        <td class="logo" style="background-color:#2c67c7;  padding:25px 0 30px 0; text-align:center; border-bottom:1px solid #E1E1E1">
                            <img src="${app_logo}" alt="" width="20%" >
                            <h2 style="color: white;">OTP Verification Code</h2>
                        </td>
                    </tr>
                    <tr><td></td></tr>	
                    <tr>
                        <td class="content" style="padding:40px 40px;">
                            <p style="font-family:Arial, Helvetica, sans-serif; font-size:15px; color:#333333; margin-top:0"> Hello, </p>
                            <p style="font-family:Arial, Helvetica, sans-serif; font-size:15px; color:#333333; margin-top:0"> ${message} <b style="font-size:24px;"> ${otp} </b> </p>
                            <p style="font-family:Arial, Helvetica, sans-serif; font-size:15px; color:#333333; margin-top:0; font-weight:bold">
                            Best Regards,                  	
                            </p>
                            <p style="font-family:Arial, Helvetica, sans-serif; font-size:15px; color:#333333; margin-top:0;  font-weight:bold">
                                PopyLi Team
                            </p>
                        </td>
                    </tr>
                    <tr>              	
                        <td  style="background: #2c67c7;  padding-bottom:60px;">
                            <table style="width:100%" border="0" cellspacing="0" cellpadding="0" class="full-wid" align="center">
                            <tr>
                                <td>	 
                                    <div style="margin:0 auto; text-align:center; padding:0 100px" class="foot-items">
                                        <p style="font-family:Arial, Helvetica, sans-serif; font-size:14px; color:#ffffff; margin-top:40px; line-height:20px;">
                                        &#169; ${moment().year()}  PopyLi |  All right Reserved
                                        </p>
                                        <p style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#000000; line-height:20px; margin-bottom:40px;">
                                        <p style="font-family:Arial, Helvetica, sans-serif; font-size:12px; color:#fff; line-height:20px;">
                                            This email and any files transmitted with it are confidential and intended solely for the use of the individual or entity to whom they are addressed. 
                                                                If you have received this email in error, please notify the system manager. This message contains confidential information and is intended only for the individual named. 
                                                                If you are not the named addressee, you should not disseminate, distribute or copy this email. Please notify the sender immediately by email if you have received this email by mistake and delete this email from your system. 
                                                                If you are not the intended recipient, you are notified that disclosing, copying, distributing or taking any action in reliance on the contents of this information is strictly prohibited.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        
                </table>
                </td>
            </tr>              
    </table>
    </td>
    </tr>        
    </table>
    </td>
    </tr>   
    </table>
    </body>
    </html>`,
    };

    // Send email using SendGrid
    try {
        const response = await sgMail.send(msg);
        console.log('Email sent successfully:', response[0].statusCode);
        console.log('Message ID:', response[0].headers['x-message-id']);
        
        return {
            status: 'yes',
            otp: otp,
            messageId: response[0].headers['x-message-id']
        };
    } catch (error) {
        console.error('Error occurred while sending email:', error.message);
        console.error('SendGrid error details:', error.response?.body);
        
        return {
            status: 'no',
            error: error.message,
            details: error.response?.body
        };
    }

}



module.exports = { mailer };



// const nodemailer = require('nodemailer');

// const mailer = async (to, fromName, appName, message, subject, title, appLogo, otp) => {
//   const transporter = nodemailer.createTransport({
//     service: 'Gmail',
//     auth: {
//       user: 'support@youngdecade.org', 
//       pass: '1*)ZuWi$McmY'        
//     }
//   });

//   const mailOptions = {
//     from: `"${fromName}" <support@youngdecade.org>`, 
//     to: to,
//     subject: subject,
//     html: `
//       <h1>${title}</h1>
//       <p>${message}</p>
//       <p>OTP: ${otp}</p>
//     `
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     return { status: 'yes' };
//   } catch (error) {
//     console.error('Error sending email:', error);
//     return { status: 'no', error: error.message };
//   }
// };

// module.exports = mailer;
