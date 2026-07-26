const prisma = require('../config/postgres')

const addData = async (req,res) => {
    try{
        const { name, email, password} = req.body;

        const newData = await prisma.user.create({
            data: {name, email, password}
        })

        res.status(201).json({message: 'new data added!'})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const getData = async (req, res) => {
    try{
        const users = await prisma.user.findMany();
        res.status(200).json(users);
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const getSingleData = async (req, res) => {
    try{
        const userId = parseInt(req.params.id);

        const user = await prisma.user.findUnique({
            where: {id: userId}
        })

        res.status(200).json(user)

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const updateData = async (req, res) => {
    try{

        const userId = parseInt(req.params.id);
        const {name, email, password} = req.body;
        
        const userUpdate = await prisma.user.update({
            where: { id: userId},
            data: {name, email, password}
        })

        res.status(200).json({message: 'updated successful'})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const deleteData = async (req, res) => {
    try{
        const userId = parseInt(req.params.id);

        const user = await prisma.user.delete({
            where: { id: userId}
        })

        res.status(200).json({message: "deleted successfully!"})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    addData, getData, getSingleData, updateData, deleteData
}