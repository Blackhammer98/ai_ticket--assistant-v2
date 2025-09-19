# 🎟️ AI-Powered Ticket Management System

A smart ticket management system that leverages AI to automatically **categorize, prioritize, and assign** support tickets to the most appropriate moderators, improving efficiency and response time.

---

## 🚀 Features

### 🤖 AI-Powered Ticket Processing
- Automatic ticket categorization  
- Smart priority assignment (low, medium, high)  
- AI-generated helpful notes for moderators  
- Related skills extraction for accurate routing  

### 👨‍💻 Smart Moderator Assignment
- Skill-based ticket assignment to moderators  
- Fallback assignment to admin if no suitable moderator is found  
- Intelligent skill-based routing system  

### 👥 User Management
- Role-based access control: **User, Moderator, Admin**  
- Moderator skill management  
- User authentication with **JWT**  

### ⚡ Background Processing
- Event-driven architecture using **Inngest**  
- Automated email notifications for ticket updates  
- Asynchronous and reliable ticket handling  

---

## 🛠️ Tech Stack
- **Backend:** Node.js with Express  
- **Database:** MongoDB  
- **Authentication:** JWT  
- **Background Jobs & Events:** Inngest  
- **AI Integration:** Google Gemini API  
- **Email Service:** Nodemailer with Mailtrap  
- **Development Tools:** Nodemon for hot reloading  

---

## 🧪 How It Works

-- User creates a new support ticket.
-- Event is triggered via Inngest.
-- AI agent (Gemini API) analyzes the ticket:
-- Categorizes the issue
-- Assigns a priority
-- Generates helpful notes
-- Identifies related skills
-- System matches the ticket to the most relevant moderator (or admin).
-- Assigned moderator gets an email notification.

## 📧 Email Notifications

-- Moderators receive ticket assignment alerts
-- Emails sent using Nodemailer + Mailtrap (safe testing environment)

## 🔮 Future Enhancements

-- Frontend dashboard with React
-- Real-time notifications via WebSockets
-- Multi-language AI support
-- Analytics dashboard for ticket trends
