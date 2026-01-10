const express = require('express');
const morgan = require('morgan');
const cors = require("cors")
const app = express();
const PORT = process.env.PORT || 3001;


app.use(express.json()); // middlewares : json parse ve log için
app.use(cors());
app.use(express.static("dist"))

morgan.token('body', (req) => {
  return req.method === 'POST' ? JSON.stringify(req.body) : '';
});

app.use(morgan(':method :url :status :res[content-length] - :response-time ms :body'));


let persons = [
  { id: "1", name: "Arto Hellas", number: "040-123456" },
  { id: "2", name: "Ada Lovelace", number: "39-44-5323523" },
  { id: "3", name: "Dan Abramov", number: "12-43-234345" },
  { id: "4", name: "Mary Poppendieck", number: "39-23-6423122" }
];

// Tüm kişiler
app.get('/api/persons', (req, res) => {
  res.json(persons);
});

// Yeni /info endpointi
app.get('/info', (req, res) => {
  const count = persons.length;
  const time = new Date();

  res.send(`
    <p>Phonebook has info for ${count} people</p>
    <p>${time}</p>
  `);
});

app.get('/api/persons/:id', (req, res) => {   
  const id = req.params.id;                   
  const person = persons.find(p => p.id === id); 

  if (person) {                               
    res.json(person);                         
  } else {                                    
    res.status(404).json({ error: 'Person not found' }); 
  }
});

app.delete('/api/persons/:id', (req, res) => {   
  const id = req.params.id;                      
  persons = persons.filter(p => p.id !== id);    
  res.status(204).end();                         
});

app.post('/api/persons', (req, res) => {
  const body = req.body;

  if (!body.name || !body.number) { 
    return res.status(400).json({ error: 'Name or number missing' }); 
  }

  const nameExists = persons.find(p => p.name === body.name); 
  if (nameExists) { 
    return res.status(400).json({ error: 'Name must be unique' }); 
  }


  const newPerson = { 
    id: Math.floor(Math.random() * 1000000).toString(),
    name: body.name, 
    number: body.number 
  };

  persons = persons.concat(newPerson); 
  res.json(newPerson); 
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
