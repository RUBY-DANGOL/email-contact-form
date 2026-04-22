# Quick Start Guide

## 1. Install Dependencies
```bash
npm install
```

## 2. Setup Gmail (ONE TIME ONLY)

### A. Enable 2-Factor Authentication
- Go to: https://myaccount.google.com/security
- Turn on 2-Step Verification

### B. Create App Password
- Go back to Security settings
- Find "App passwords"
- Select Mail + Windows Computer
- Copy the 16-character password

### C. Create .env file
```bash
copy .env.example .env
```

Then edit `.env` with your credentials:
```
GMAIL_USER=your_email@gmail.com
GMAIL_PASSWORD=xxxx xxxx xxxx xxxx
```

## 3. Start Server
```bash
npm start
```

## 4. Open in Browser
```
http://localhost:3000
```

## 5. Test It!
- Fill out the form
- Check your Gmail inbox for the notification email
- User gets a confirmation email too

---

**That's it! Your form is ready to use.**

For detailed information, see [README.md](./README.md)
