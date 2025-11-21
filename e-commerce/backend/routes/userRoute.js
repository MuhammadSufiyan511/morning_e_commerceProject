import express from 'express'
import UserModel from '../models/userModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express()

router.use(express.json())

//register
router.post('/registerUser', async (req, res)=>{
    try{
    const {username, email, password} = req.body
    const matchEmail = await UserModel.findOne({email})
    if(matchEmail){
        res.status(401).send("User already exists")
    }
    const hashRounds = 10
    const hashPassword = await bcrypt.hash(password, hashRounds)
    const newUser = new UserModel({
        username,
        email,
        password : hashPassword
    })
    await newUser.save()
    res.json({
        message: "User Registered"
    })
    
    }catch(err){
            res.status(401).send("User not registered ")
    }
})

//login 

router.post('/loginUser', async (req, res) => {
    try {
        const { email, password } = req.body;

        const findEmail = await UserModel.findOne({ email });
        if (!findEmail) {
            return res.status(404).send("User not found");
        }

        const matchPassword = await bcrypt.compare(password, findEmail.password);
        if (!matchPassword) {
            return res.status(400).send("Invalid Credentials");
        }

        const token = jwt.sign(
            { id: findEmail._id, name: findEmail.username, email: findEmail.email },
            process.env.JWT_TOKEN,
            { expiresIn: "7d" }
        );

        return res.json({
            message: "User logged in",
            user: findEmail.username,
            token: token
        });

    } catch (error) {
        console.error(error);
        return res.status(500).send("Internal server error");
    }
});

export default router