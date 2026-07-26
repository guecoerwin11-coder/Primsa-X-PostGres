const express = require('express')
const router = express.Router()
const { addData, getData, getSingleData,  updateData, deleteData
} = require('../controller/CRUD')

router.post('/', addData)
router.get('/users', getData)
router.get('/users/:id', getSingleData)
router.put('/users/:id', updateData)
router.delete('/users/:id', deleteData)

module.exports = router