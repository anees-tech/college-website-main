# Email Configuration Guide

## Gmail Setup (Recommended)

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings: https://myaccount.google.com/
2. Click on "Security" in the left sidebar
3. Under "Signing in to Google", click on "2-Step Verification"
4. Follow the prompts to enable 2-factor authentication

### Step 2: Generate App Password
1. After enabling 2FA, go back to Security settings
2. Under "Signing in to Google", click on "App passwords"
3. Select "Mail" as the app and "Other (Custom name)" as the device
4. Enter "College Website" as the custom name
5. Click "Generate"
6. Copy the 16-character password (it will look like: abcd efgh ijkl mnop)

### Step 3: Update Environment Variables
Create a `.env` file in your backend folder with:
```
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-16-character-app-password
```

Replace:
- `your-email@gmail.com` with your actual Gmail address
- `your-16-character-app-password` with the app password from Step 2

## Alternative Email Services

### Option 1: Outlook/Hotmail
```javascript
const transporter = nodemailer.createTransport({
  service: "hotmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

### Option 2: Yahoo
```javascript
const transporter = nodemailer.createTransport({
  service: "yahoo",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // Use App Password for Yahoo too
  },
});
```

### Option 3: Custom SMTP (For any email provider)
```javascript
const transporter = nodemailer.createTransport({
  host: "smtp.your-provider.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
```

## Current Status
✅ The system is now configured to work even if email fails
✅ Online course requests will be saved to the database
✅ Admin can see all requests in the dashboard
⚠️  Email notifications require proper configuration

## Testing Without Email
You can test the entire system without email by:
1. Submitting online course requests (they'll be saved to database)
2. Viewing requests in the admin dashboard
3. Approving/rejecting requests (status will update in database)
4. Email setup can be done later without affecting functionality
