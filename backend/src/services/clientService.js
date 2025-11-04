const { Op } = require('sequelize')
const {Client} = require('../db/models')

exports.getClients = async() => {
    const clients = await Client.findAll()
    return clients
}

exports.createClient = async(clientData) => {
    const {name, email, job, price, status} = clientData
    const create = await Client.create({name, email, job, price, status})
    return create
}

exports.updateClient = async(id, clientData) => {
    const {name, email, job, price, status} = clientData
     await Client.update({name, email, job, price, status}, {where: {id}})
    return await Client.findByPk(id)
}

exports.deleteClient = async(id) => {
    await Client.destroy({where: {id}})
    return `message: Client deleted`
}

exports.searchClient = async(search) => {
    const clients = await Client.findAll({
        where:{[Op.or]:[
            {name:{ [Op.iLike]: `%${search}%`}},
            {email:{ [Op.iLike]: `%${search}%`}},
            {job:{ [Op.iLike]: `%${search}%`}}
        ]}
    })
    return clients
}