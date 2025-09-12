const express = require("express")
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient()
const app = express()

app.use(express.json())

app.use((req, res, next) => {
    res.setHeader("Access-Contral-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Methods", "GET", "POST", "PUT", "DELETE")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type")
    next()
})

app.get('/', (req, res) => {
  res.json({ message: 'Backend server is running!' });
})

//test API
app.get("/test", (req, res) =>{
    try {
        res.status(200).json({ message: "API is working"})
    } catch {
        res.status(500).json({ message: error.message})
    }
})

//get all users
app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
})

//get user by id
app.get("/users/:id", async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: {
                id: Number(req.prisma.id),
            },
        })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
})

//create user
app.post("/user", async (req, res) => {
    try {
        const user = await prisma.user.create({
            data: {
            name: req.body.name,
            email: req.body.email,
            }
        })
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
})

//update user
app.put("/users/:id", async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: Number(req.prisma.id),
            },
            data: {
                name: req.body.name,
                email: req.body.email
            }
        })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: error.message})
    }
})

//delete user
app.delete("/user/:id", async (req, res) => {
    try {
        const user = await prisma.user.delete({
            where: {
                id: Number(req.prisma.id)
            }
        })
        res.status(200).json(user)
    } catch (error) {
        res.status.json({message: error.message})
    }
})

const PORT = process.env.PORT || 4000
app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`))