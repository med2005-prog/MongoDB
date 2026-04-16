# MongoDB Checkpoint Solution 🚀

This repository contains the solution for the MongoDB CRUD Operations Checkpoint.

## 📂 Project Structure
- `checkpoint.mongo.js`: Raw MongoDB shell commands for direct execution in `mongosh`.
- `dashboard/`: A premium React application to visualize the CRUD operations step-by-step.

## 🛠️ How to View the Dashboard
1. Navigate to the `dashboard` directory:
   ```bash
   cd dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the provided local URL in your browser.

## 📝 Checkpoint Tasks Covered
1. **Database Creation**: `use contact`
2. **Collection Creation**: `db.createCollection("contactlist")`
3. **Bulk Insertion**: 5 contacts added with various fields.
4. **Read Operations**: 
   - Display all contacts.
   - Filter by Age (> 18).
   - Complex Filter (Age > 18 & Name contains "ah").
5. **Update Operation**: Change first name from "Seif" to "Anis".
6. **Delete Operation**: Remove contacts aged < 5.

## ✨ Features of the Dashboard
- **Interactive Step Execution**: Click through each phase of the checkpoint.
- **Live State Management**: See how the collection data changes in real-time.
- **Code Reference**: View the exact MongoDB shell command for each step.
- **Premium UI**: Built with React, Tailwind-inspired glassmorphism, and Framer Motion.
