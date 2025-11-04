const {getClients, createClient, updateClient, deleteClient, searchClient} = require('../services/clientService')

exports.getAllClients = async(req,res) => {
    try{
        const clients = await getClients()
        res.json(clients)
    }catch(e){
        console.log(e)
        res.status(500).json({
            error: e
        })
    }
}

exports.createClient = async(req,res) => {
    try{
        const newClient = await createClient(req.body)
        res.json(newClient)
    } catch(e){
        console.log(e)
        res.status(500).json({
            error: e
        })
    }
}

exports.updateClient = async(req,res) => {
    try{
        const updatedClient = await updateClient(req.params.id, req.body)
         if(!updateClient){
            res.status(404).json({
                message: 'client not found'
            })
        }
        res.json(updatedClient)
    } catch(e) {
        console.log(e)
        res.status(500).json({
            error: e
        })
    }
}

exports.deleteClient = async(req,res) => {
    try{
        const destroyClient = await deleteClient(req.params.id)
        if(!destroyClient){
            res.status(404).json({
                message: 'client not found'
            })
        }
        res.json(destroyClient)
    } catch(e){
        console.log(e)
        res.status(500).json({
            error: e
        })
    }
}

exports.searchClient = async(req,res) => {
    const {q} = req.query

    const clients = await searchClient(q)

    res.json(clients)
}