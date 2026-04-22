# Interactive Form with Email Notifications

A simple, modern contact form with real-time validation, backend processing, and Gmail notifications.

## Features

✅ **Modern UI** - Beautiful, responsive form design  
✅ **Form Validation** - Real-time client-side validation  
✅ **Backend Processing** - Express.js server for handling submissions  
✅ **Email Notifications** - Get notified on Gmail when someone submits the form  
✅ **User Confirmation** - Automatic confirmation email sent to users  
✅ **Professional HTML Emails** - Beautifully formatted email templates  

## Project Structure

```
interactive_form/
├── index.html          # Form UI
├── styles.css          # Styling
├── script.js           # Frontend validation and submission
├── server.js           # Express backend with email integration
├── package.json        # Dependencies
├── .env.example        # Environment variables template
└── README.md           # This file
```

## Prerequisites

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **Gmail Account** - For sending notifications

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This will install:
- **express** - Web framework
- **nodemailer** - Email sending
- **dotenv** - Environment variables
- **cors** - Cross-origin requests
- **body-parser** - Request parsing

### 2. Configure Gmail

#### Step 1: Enable 2-Factor Authentication
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable **2-Step Verification**

#### Step 2: Create App Password
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Navigate to **App passwords** (only visible after 2FA is enabled)
3. Select **Mail** and **Windows Computer** (or your device)
4. Generate an app password
5. Copy the 16-character password

#### Step 3: Create .env File
1. Copy `.env.example` to `.env`
   ```bash
   cp .env.example .env
   ```
   (On Windows: `copy .env.example .env`)

2. Edit `.env` and add your credentials:
   ```
   GMAIL_USER=your_email@gmail.com
   GMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   PORT=3000
   ```

### 3. Run the Server

```bash
npm start
```

You should see:
```
╔════════════════════════════════════════╗
║   Interactive Form Server Running      ║
║   http://localhost:3000                ║
╚════════════════════════════════════════╝
```

### 4. Open the Form

Open your browser and navigate to: **http://localhost:3000**

## How It Works

### Frontend Flow
1. User fills in the form (Name, Email, Message)
2. Real-time validation on blur events
3. On submit, frontend validates all fields
4. If valid, sends POST request to backend
5. Shows success/error message

### Backend Flow
1. Server validates all inputs
2. Creates two emails:
   - **Notification Email** - Sent to your Gmail with the message
   - **Confirmation Email** - Sent to the user's email
3. Returns success/error response

### Email Templates
Both emails are professionally formatted HTML with:
- Clear subject lines
- Formatted body content
- Easy-to-read layouts

## Form Validation

### Client-Side Validation
- **Name**: Minimum 2 characters
- **Email**: Valid email format (includes @)
- **Message**: Minimum 10 characters

### Server-Side Validation
Same validation rules applied on the backend for security

## API Endpoints

### POST `/api/send-message`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Response (Success - 200):**
```json
{
  "message": "Message sent successfully!"
}
```

**Response (Error - 400/500):**
```json
{
  "message": "Error description"
}
```

## Troubleshooting

### Email not sending?
1. ✓ Verify 2FA is enabled on your Google account
2. ✓ Check that you're using the App Password (not your regular password)
3. ✓ Ensure `.env` file is in the root directory
4. ✓ Check the console for error messages

### "Service not available" error
- Make sure you've created an App Password correctly
- Try generating a new App Password and updating `.env`

### Form not submitting?
1. ✓ Check browser console (F12) for errors
2. ✓ Make sure server is running (`npm start`)
3. ✓ Verify the form fields meet validation requirements

### Port already in use?
Change the PORT in `.env`:
```
PORT=3001
```
Then access at: `http://localhost:3001`

## Customization

### Change Form Fields
Edit `index.html` to add/remove fields, then update `script.js` and `server.js`

### Change Email Template
Edit the `html` property in `mailOptions` in `server.js`

### Change Styling
Modify `styles.css` to match your brand

### Change Validation Rules
Update validation functions in `script.js` and `server.js`

## Security Notes

- ✓ `.env` file is NOT included in version control (git should ignore it)
- ✓ All inputs are validated server-side
- ✓ HTML is escaped to prevent injection attacks
- ✓ App Password is more secure than using your main Gmail password

## Files Reference

**index.html**
- Contains the form markup
- Inputs: name, email, message
- Links to CSS and JavaScript

**styles.css**
- Modern gradient background
- Responsive design
- Form animations
- Error state styling

**script.js**
- Real-time validation
- Form submission via fetch API
- Error/success message handling
- User feedback

**server.js**
- Express server setup
- Email configuration with Nodemailer
- POST endpoint for form submission
- Server-side validation
- HTML email formatting

## Future Enhancements

- [ ] Database to store submissions
- [ ] Admin dashboard to view messages
- [ ] Custom email templates
- [ ] File upload support
- [ ] Spam protection (CAPTCHA)
- [ ] Rate limiting
- [ ] Message archiving

## Support

If you encounter issues:
1. Check the console (F12 in browser)
2. Check the terminal where server is running
3. Verify `.env` configuration
4. Ensure Gmail account has App Passwords enabled

---

**Created:** 2026-04-21  
**Version:** 1.0.0
