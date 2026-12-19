const mongoose = require('mongoose')

const numArgs = process.argv.length
//if password is not given
if (numArgs <3) {
    console.log('atleast give me password')
    process.exit(1)
}

const password = process.argv[2]
const url =`mongodb+srv://ankitkariya87_db_user:${password}@cluster0.c8kodl7.mongodb.net/phonebookApp?retryWrites=true&w=majority&appName=Cluster0`
mongoose.set('strictQuery', false)
mongoose.connect(url, {family:4})

const personSchema = new mongoose.Schema({
    name:String,
    number:String
})

const Person = mongoose.model('Person', personSchema)


if (numArgs === 4){
    console.log('give both name and number')
    process.exit(1)
} else if (numArgs > 4){
    const person = new Person({
        name : process.argv[3],
        number : process.argv[4]
    })

    person.save().then(result => {
        console.log(`added ${person.name} number ${person.number} to phonebook`)
        mongoose.connection.close()
    })
}
    

if (numArgs === 3){
    console.log('phonebook:')
    Person.find({}).then(result => {
        result.forEach(person => {
            console.log(`${person.name} ${person.number}`)
            mongoose.connection.close()
        })
    })
}
