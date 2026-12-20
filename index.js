//first run npm install dotenv
require('dotenv').config()
const express = require('express')
//middlewhere library for logging stuff
const morgan = require('morgan')
const app = express()
app.use(express.json())
morgan.token('body', (request) => new String(JSON.stringify(request.body)))
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'))

//use cor middlewhere for frontend and backend talk
//we will need to use command npm install cors for this to work
//const cors = require('cors')
//app.use(cors())


//for static front end to work
app.use(express.static('dist'))


//import MongoDB database
const Person = require('./models/person')
const { default: persons } = require('../phonebook/src/services/persons')


//helper functions
const generateId = () => {
    const maxId = persons.length > 0 ? 
                Math.max(...persons.map(n => n.id)) : 0
    return String(maxId+1)
}


//-----------requests---------------//
app.get('/', (request, response) =>{
    Pers
    response.send('<h1> Hello World!</h1>')
})

app.get('/api/persons', (request, response) => {
    Person.find({}).then(persons => {
        response.json(persons)
    })
})


app.get('/info', (request, response) => {
    Person.find({}).then(persons => {
        const len = persons.length
    const date = Date()
    response.send(`<p> Phonebook has info  for ${len} people.</p> <p> ${date}</p>`)
    })
})

//get person by id
app.get('/api/persons/:id', (request, response, next) =>{
    const id = request.params.id
    Person.findById(id)
      .then(person => {
        if (person){
            response.json(person)
        } else {
            response.status(404).end()
        }
     })
    .catch(error => next(error))
})

app.delete('/api/persons/:id', (request, response, next) => {
    const id = request.params.id
    Person.findByIdAndDelete(id)
      .then(result => {
        response.status(204).send()
      })
      .catch(error => next(error))  
})


//post new numbers
app.post('/api/persons', (request, response,next) => {
    //console.log("post request arrived")
    const body = request.body

    //validation is done by MongoDB
    //Validation error handeled by errorHandler
    const person = Person({
        name: body.name,
        number: body.number,
    })
    console.log(`person's name is ${body.name}`)
    person.save()
      .then(newPerson => {
        response.json(person)
      })
      .catch(error => next(error))
})


//request to modify exitsing record
app.put('/api/persons/:id', (request, response, next) => {
    console.log("entering put backend")
    const {name, number} = request.body
    const id = request.params.id
    Person.findById(id)
     .then(person => {
        if(!person){
            return response.status(404).end()
        }
        //we are here implies the person exists
        person.number = number
        return person.save().then(updatedPerson => {
            response.json(updatedPerson)
        })
     })
     .catch(error => next(error))
})



//unknown endpoint
const unknownEndpoint = (request, response) => {
    response.status(404).json({
        error: "unknown endpoint"
    })
}

app.use(unknownEndpoint)

//error handline middlewhere
const errorHandler = (error, request, response, next) => {
    console.error(error.message)
    if (error.name === 'CastError'){
        return response.status(400).send({
            error: "malformatted id"
        })
    } else {
        response.status(400).json({
            error: error.message
        })
    }
    next(error)
}
app.use(errorHandler)



//put down a port
const PORT = process.env.PORT || 3001

app.listen(PORT, ()=>{
    console.log(`Server ruuning on port ${PORT}`)
})

