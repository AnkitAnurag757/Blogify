# 📝 Blog App  

A **full-stack blogging platform** built using **Node.js**, **Express**, and **MongoDB**, allowing users to register, log in, write, and comment on blog posts.  
The app supports **secure JWT authentication**, **image uploads**, and **dynamic EJS views**, delivering a complete end-to-end CRUD experience.  

---

## 🚀 Features  

✅ **User Authentication** — Secure login and signup with JWT & cookies  
✅ **Create, Edit, Delete Blogs** — Full CRUD functionality  
✅ **Comment System** — Users can comment on any post  
✅ **Image Uploads** — Upload blog images using Multer & Cloudinary  
✅ **Responsive EJS Templates** — Simple, dynamic frontend using EJS  
✅ **Environment-Based Config** — Uses `.env` for keys and secrets  
✅ **Scalable Structure** — MVC-based folder organization  

---

## 🧩 Tech Stack  

| Category | Technology |
|-----------|-------------|
| **Frontend** | EJS Templates, CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | JWT (jsonwebtoken), cookie-parser |
| **File Uploads** | Multer, Cloudinary, Streamifier |
| **Environment Config** | dotenv |
| **Development Tool** | nodemon |

---

## 📁 Folder Structure  

Blog App/
│
├── app.js # Main server entry point
├── package.json # Dependencies and scripts
├── .env # Environment variables
├── /models # Mongoose models (User, Blog, Comment)
├── /routes # Express route handlers
├── /middlewares # Custom middlewares (Auth, etc.)
├── /public # Static assets (CSS, Images)
└── /views # EJS templates

yaml
Copy code

---

## ⚙️ Installation and Setup  

### 1️⃣ Clone the repository  
```bash
git clone https://github.com/yourusername/blog-app.git
cd blog-app
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Create a .env file
Add your environment variables:

env
Copy code
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
4️⃣ Run the app
bash
Copy code
# For development
npm run dev

# For production
npm start
Then open:
👉 http://localhost:5000

💡 How It Works
User Authentication

Signup and Login endpoints generate JWTs and store them in cookies.

Protected routes verify JWT before allowing blog operations.

Blog CRUD Operations

Users can create, edit, or delete posts.

Each blog is linked to its author (via Mongoose relationships).

Comments Section

Users can add comments on individual posts.

Image Uploads

Images are uploaded via Multer, streamed, and stored on Cloudinary.

🧠 What I Learned
Structuring a full-stack Express app using the MVC pattern.

Using Mongoose models for database schema design and validation.

Implementing JWT authentication for secure login systems.

Handling file uploads with Multer and integrating Cloudinary for image hosting.

Managing environment variables and configuration for scalable deployment.

Writing clean, modular code and reusable middleware functions.

📸 Screenshots (Optional)
(You can add these once you deploy or take screenshots)

pgsql
Copy code
/public/images/
├── homepage.png
├── blog-details.png
└── login.png
🌐 Future Improvements
Add “Like” and “Bookmark” features

Use a frontend framework (React or Next.js) for better UI

Enable user profile customization

Implement search and category filtering

