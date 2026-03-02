# Spendify - MERN Stack Expense Tracker
<img width="318" height="82" alt="Screenshot 2026-03-02 165724" src="https://github.com/user-attachments/assets/f5cb1a8a-1905-445a-8137-3c5ef33bb068" />


Spendify is a modern expense tracking application built with the MERN stack (MongoDB, Express, React, Node.js). It features a colorful UI, budget management, custom categories, and AI-powered financial insights.

## Features

- **Authentication**: Secure JWT-based login and registration.
- **Dashboard**: Visual overview of spending, budget status, and top categories.
- **Expense Management**: Add, delete, and view transactions.
- **Custom Categories**: Create and manage personalized categories with colors.
- **AI Insights**: "Nova" AI advisor analyzes spending habits (Powered by Gemini).
- **Responsive Design**: Works seamlessly on desktop and mobile.

## Tech Stack

- **Frontend**: React 19, Tailwind CSS, Recharts, Lucide React.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB.
- **AI**: Google Gemini API.

## Getting Started

### Prerequisites

- Node.js installed.
- MongoDB installed locally or a MongoDB Atlas connection string.
- A Google Gemini API Key.

### Backend Setup

1. Navigate to the backend folder (if you haven't created it yet, move the server files into a `backend` folder):
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. **Important:** Create a `.env` file in the `backend` folder with your credentials:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   API_KEY=your_google_gemini_api_key
   ```

4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Open the project root.
2. Serve the application. Since this project uses ES Modules and CDN imports for React, you can use a simple static server like `live-server` or the built-in preview environment.

## Usage

1. Open the application in your browser.
2. Click "Sign Up" to create a new account.
3. Set your monthly budget in the Dashboard.
4. Start adding expenses and creating custom categories!

## License & Rights
© 2026 Mayur Tayade. All rights reserved.

This project is the intellectual property of the author.
No permission is granted to copy, use, modify, distribute, or reproduce this project or any part of its codebase without explicit written consent.
