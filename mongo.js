const mongoose = require('mongoose');

// Get command-line arguments
const args = process.argv;

if (args.length < 3) {
  console.log('Please provide the password as an argument: node mongo.js <password>');
  process.exit(1);
}

const password = args[2];
const url = `mongodb+srv://areinch:${password}@pbbackend.6it6i40.mongodb.net/?appName=pbbackend`;

mongoose.set('strictQuery', false);
mongoose.connect(url);

// Schema
const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Person = mongoose.model('Person', personSchema);

// if only password → show all persons
if (args.length === 3) {
  Person.find({}).then(result => {
    console.log('phonebook:');
    result.forEach(person => {
      console.log(`${person.name} ${person.number}`);
    });
    mongoose.connection.close();
  });
}

// if name and number → add new person
else if (args.length === 5) {
  const person = new Person({
    name: args[3],
    number: args[4],
  });

  person.save().then(() => {
    console.log(`added ${args[3]} number ${args[4]} to phonebook`);
    mongoose.connection.close();
  });
}
