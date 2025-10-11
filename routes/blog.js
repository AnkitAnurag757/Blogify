// const { Router } = require("express");
// const multer = require("multer");
// const path = require("path");

// const Blog = require("../models/blog");
// const Comment = require("../models/comment");

// const router = Router();

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.resolve(`./public/uploads/`));
//   },
//   filename: function (req, file, cb) {
//     const fileName = `${Date.now()} - ${file.originalname}`;
//     cb(null, fileName);
//   },
// });

// const upload = multer({ storage: storage });

// router.get("/add-new", (req, res) => {
//   return res.render("addBlog", {
//     user: req.user,
//   });
// });

// router.get("/:id", async (req, res) => {
//   const blog = await Blog.findById(req.params.id).populate("createdBy");
//   const comments = await Comment.find({blogId: req.params.id}).populate(
//    'createdBy'
//   )
  
//   return res.render("blog", {
//     user: req.user,
//     blog,
//     comments,
//   });
// });

// router.post("/comment/:blogId", async (req, res) => {
//   const { contents } = req.body;
//   if (!contents || contents.trim() === "") {
    
//     return res.redirect('/');
//   }
//   await Comment.create({
//     content: contents,
//     blogId: req.params.blogId,
//     createdBy: req.user._id,
//   });
//    return res.redirect(`/blog/${req.params.blogId}`);
// });

// router.post("/", upload.single("coverImage"), async (req, res) => {
//   const { title, body } = req.body;
//   const blog = await Blog.create({
//     body,
//     title,
//     createdBy: req.user._id,
//     coverImageURL: `/uploads/${req.file.filename}`,
//   });
//   return res.redirect(`/blog/${blog._id}`);
// });

// module.exports = router;


const { Router } = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier"); // Used for buffer-to-stream conversion
const path = require("path"); // Needed for resolving views/paths

const Blog = require("../models/blog");
const Comment = require("../models/comment");

const router = Router();

require("dotenv").config();

// CLOUDINARY CONFIGURATION 
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// MULTER SETUP: Use memory storage to get the file buffer
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Function to handle the stream upload to Cloudinary
const streamUpload = (fileBuffer, options = {}) => {
  return new Promise((resolve, reject) => {
    // Set a folder for organization
    const defaultOptions = { folder: "blog-covers" };
    const uploadOptions = { ...defaultOptions, ...options };
    
    const stream = cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
      if (result) {
        resolve(result);
      } else {
        reject(error);
      }
    });

    // Convert the fileBuffer to a stream and pipe it to Cloudinary
    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};

// --- VIEWS AND GET ROUTES ---

// Functionality 1: Render the Add Blog form
router.get("/add-new", (req, res) => {
  return res.render("addBlog", {
    user: req.user,
  });
});

// Functionality 2: Render the detailed Blog post with comments
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("createdBy");
  const comments = await Comment.find({blogId: req.params.id}).populate(
   'createdBy'
  )
  
  return res.render("blog", {
    user: req.user,
    blog,
    comments,
  });
});

// --- POST ROUTES ---

// Functionality 3: Handle New Comment submission
router.post("/comment/:blogId", async (req, res) => {
  const { contents } = req.body;
  
  if (!contents || contents.trim() === "") {
    // Note: Redirecting to '/' might lose context. Redirecting to the blog is better.
    return res.redirect(`/blog/${req.params.blogId}`);
  }
  
  await Comment.create({
    content: contents,
    blogId: req.params.blogId,
    createdBy: req.user._id,
  });
   return res.redirect(`/blog/${req.params.blogId}`);
});

// Functionality 4: Handle New Blog post creation (Now using Cloudinary)
router.post("/", upload.single("coverImage"), async (req, res) => {
  const { title, body } = req.body;

  if (!req.file) {
    // Case: Blog created without an image.
    console.warn("Blog created without a cover image.");
    const blog = await Blog.create({
        body,
        title,
        createdBy: req.user._id,
        coverImageURL: "", // Use empty string for no image
    });
    return res.redirect(`/blog/${blog._id}`);
  }

  try {
    // 1. UPLOAD IMAGE TO CLOUDINARY
    const uploadResult = await streamUpload(req.file.buffer);

    // 2. CREATE BLOG RECORD IN MONGOOSE with the returned secure_url
    const blog = await Blog.create({
      body,
      title,
      createdBy: req.user._id,
      // Store the secure_url from Cloudinary
      coverImageURL: uploadResult.secure_url, 
      // Optionally store public_id for deletion later
      cloudinaryPublicId: uploadResult.public_id // Best practice to save this
    });

    // 3. REDIRECT
    return res.redirect(`/blog/${blog._id}`);
    
  } catch (error) {
    console.error("Error during blog creation or image upload:", error);
    // Render an error page or redirect with a message for a 500 status
    return res.status(500).render("error", { 
        message: "Failed to create blog post due to upload error.", 
        user: req.user 
    });
  }
});

// Export the router
module.exports = router;