import mailgen from 'mailgen';

const emailVerificationTemplate = (username , verificationLink)=>{
    return {
    body: {
        name: username,
        intro: 'Welcome to our application! We\'re very excited to have you on board.',
        action: {
            instructions: 'To get started with your account, please click the button below to verify your email address:',
            button: {
                color: '#22BC66', 
                text: 'Verify Email',
                link: verificationLink
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
    };
}

const forgotPasswordTemplate = (username , PasswordResetLink)=>{
    return {
    body: {
        name: username,
        intro: 'You have received this email because a password reset request for your account was received.',
        action: {
            instructions: 'Click the button below to reset your password:',
            button: {
                color: '#DC4D2F', 
                text: 'Reset Password',
                link: PasswordResetLink
            }
        },
        outro: 'If you did not request a password reset, no further action is required on your part.'
    }
    };
}