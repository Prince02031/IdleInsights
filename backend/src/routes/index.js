import { Router } from "express";  

const router = Router();  

// Define a basic route
router.get("/", (req, res) => {
  res.json({ message: "Welcome to the API" });  
});

// You can add more routes here, e.g., for tasks, users, etc.

export default router; 
