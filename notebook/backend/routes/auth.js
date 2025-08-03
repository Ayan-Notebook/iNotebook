const express = require('express');
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt =require('bcryptjs');
var jwt = require('jsonwebtoken');
var fetchuser = require('../middleware/fetchuser');

const router = express.Router();

const JWT_SECRET= 'arpan121';
//route 1
// Create a user using POST "/api/auth" - doesn't require auth
router.post('/createuser', [
    body('name', 'Enter a valid name').isLength({ min: 3 }),
    body('email',).isEmail().withMessage('Not a valid e-mail address'),
    body('password', 'Password must be at least five characters long.').isLength({ min: 5 }),
], async (req, res) => {
    let success=false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({success, errors: errors.array() });
    }

    try {
        // Check if email already exists
        const existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).json({ success, error: 'Email is already registered' });
        }

        const salt = await bcrypt.genSalt(10);
const secPass= await bcrypt.hash(req.body.password,salt);
        // Create new user
        const user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: secPass,
        });
        const data ={
                user:{
                        id:user.id
                }
        }
       const authtoken= jwt.sign(data,JWT_SECRET)
        // return res.json(user);
        success=true;
        res.json({success,authtoken})

    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: 'Server error' });
    }
});
// route 2
// authentication a user using a POST "/api/auth/login" -no login required

router.post('/login', [
    body('email',).isEmail().withMessage('Not a valid e-mail address'),
    body('password','password can not be blank').exists()

], async (req, res) => {
   let success=false;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
   }

const  {email,password}=req.body;
try {
    let user= await User.findOne({email});
    if(!user){
        success=false;

        return res.status(400).json({ errors: "please try to login with a correct credential" });
    }
       const passwordCompare = await bcrypt.compare(password, user.password);
        if(!passwordCompare){
            success=false;
        return res.status(400).json({ success,  errors: "please try to login with a correct credential" });

        }
        const data = {
            user:{
            id: user.id
        }
    }
    
    const authtoken= jwt.sign(data,JWT_SECRET)
    success=true;
    res.json({success, authtoken})
} catch (error) {
    console.error(error);
    return res.status(500).json({ error: ' internal Server error' });

}
   
});
// route 2
//get logged in user details
//  POST "/api/auth/login" login requird
router.post('/getuser', fetchuser, async (req, res) => {
    try {
        const userId = req.user.id; // Extract the user ID from the JWT

        const user = await User.findOne({ _id: userId }).select("-password"); // Corrected query to find user by ID
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.send(user);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
});


module.exports = router;
