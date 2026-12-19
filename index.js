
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


//main data
let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]


//helper functions
const generateId = () => {
    const maxId = persons.length > 0 ? 
                Math.max(...persons.map(n => n.id)) : 0
    return String(maxId+1)
}


//-----------requests---------------//
app.get('/', (request, response) =>{
    response.send('<h1> Hello World!</h1>')
})

app.get('/api/persons', (request, response) => {
    console.log("trying to get persons")
    response.json(persons)
})


app.get('/info', (request, response) => {
    const len = persons.length
    const date = Date()
    response.send(`<p> Phonebook has info  for ${len} people.</p> <p> ${date}</p>`)
})

app.get('/api/persons/:id', (request, response) =>{
    const id = request.params.id
    const person = persons.find(person => person.id === id)

    if (person) {
        response.json(person)
    } else {
        //console.log('person not found')
        response.status(404).send()
    }   
})

app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    persons = persons.filter(person => person.id !== id)
    response.status(204).send()
})

app.post('/api/persons', (request, response) => {
    console.log("post request arrived")
    const body = request.body

    //if name or number is missing 
    if(!body.name || !body.number) {
        return response.status(400).json({
            error: 'name or number is missing'})
    }

    //if name already exists
    console.log('Incoming body:', request.body)
    console.log('Persons before request:', persons)
    const nameExists = persons.find(person => person.name === body.name)
    console.log(`nameExist is ${nameExists}`)
    if (nameExists){
        return response.status(400).json({
            error: 'name must be unique'})
    }

    //correct path so store entry
    const person = {
        name: body.name,
        number: body.number,
        id: generateId()
    }
    console.log(`person's name is ${body.name}`)
    persons = persons.concat(person)
    response.json(person)
})



const PORT = process.env.PORT || 3001

app.listen(PORT, ()=>{
    console.log(`Server ruuning on port ${PORT}`)
})

