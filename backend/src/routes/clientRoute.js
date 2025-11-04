const express = require('express')
const {getAllClients, createClient, updateClient, deleteClient, searchClient} = require('../controllers/clientController')

const router = express.Router()

router.get('/', getAllClients)
router.post('/', createClient)
router.put('/:id', updateClient)
router.delete('/:id', deleteClient)
router.get('/search', searchClient)

module.exports = router