# 🌾 Farmer Management System

A web-based **Farmer Management System** designed to digitize and simplify farmer registration, land management, animal husbandry, and agricultural machinery records.

The system provides a centralized platform for managing farmer information and helps administrators monitor and manage agricultural records efficiently.

## 📌 Project Overview

The Farmer Management System is developed to reduce manual record-keeping and improve the accessibility and management of agricultural information.

It provides a user-friendly interface for farmers to register and maintain their details, while administrators can review farmer records and manage information through an admin dashboard.

## ✨ Key Features

### 👨‍🌾 Farmer Management
- Farmer registration with personal details.
- Unique Farmer ID generation.
- Farmer login functionality.
- District, Taluk, and Village information.
- OTP-based verification flow.

### 🌱 Land Management
- Maintain farmer land records.
- Store land-related information.
- View land details through the system.

### 🐄 Animal Husbandry
- Maintain livestock and animal records.
- Store animal-related information.
- Admin access to animal records.

### 🚜 Machinery Management
- Record agricultural machinery details.
- Maintain machine type and quantity.
- Manage machinery information.

### 🛡️ Admin Dashboard
- View registered farmers.
- Approve and reject farmer applications.
- Edit and delete farmer records.
- View land, animal, and machinery details.
- Search and filter farmer records.
- Monitor farmer information.

### 📊 Additional Features
- District-wise farmer information.
- Crop suggestion utility.
- PDF export functionality for animal records.
- English and Kannada language support.

## 🛠️ Technologies Used

| Component | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Additional Backend | Python, Flask |
| API Communication | REST API |
| Development Tools | VS Code, Postman, Git, GitHub |

## 📂 Project Structure

```text
Farmer-Management-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend-express/
│   ├── models/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── backend-flask/
│   ├── app.py
│   └── survey_logic.py
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Chandanadm/Farmer-Management-System.git
```

```bash
cd Farmer-Management-System
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will generally run at:

`http://localhost:3000`

### 3. Express Backend Setup

Open another terminal:

```bash
cd backend-express
npm install
```

Configure the MongoDB connection in the database configuration file and start the server:

```bash
node server.js
```

### 4. Flask Backend Setup

Open another terminal:

```bash
cd backend-flask
```

Install the required Flask dependencies in your Python environment, then run:

```bash
python app.py
```

## 🗄️ Database

The project uses MongoDB to store and manage application data, including:

- Farmer details
- Land information
- Animal records
- Machinery records
- Administrator information

## 🔮 Future Enhancements

- Integration with government agricultural services.
- Real-time weather information.
- Advanced crop recommendation system.
- Mobile-friendly farmer application.
- More detailed agricultural analytics and reports.

## 🎯 Project Objective

To develop a centralized digital platform that simplifies farmer registration and agricultural record management while improving administrative efficiency and accessibility.

## 👩‍💻 Developer

**Chandana D M**

GitHub: [@Chandanadm](https://github.com/Chandanadm)

---

⭐ If you find this project useful, consider giving the repository a star!