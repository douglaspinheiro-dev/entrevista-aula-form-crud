const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors')
const { Sequelize, Model, DataTypes } = require('sequelize');

const app = express();
const corsOptions = {
  "origin": "*",
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 204
}
app.use(cors(corsOptions))
const port = 3000;

// Create Sequelize instance
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite'
});


// Define Evento model
class Evento extends Model {}
Evento.init({

  tipoEvento: DataTypes.STRING,
  nome: DataTypes.STRING,
  telefone: DataTypes.STRING,
  email: DataTypes.STRING,
  data: DataTypes.STRING,
  inicio: DataTypes.STRING,
  fim: DataTypes.STRING,
  quantidadeDePessoas: DataTypes.STRING,
  cep: DataTypes.STRING,
  rua: DataTypes.STRING,
  numero: DataTypes.STRING,
  complemento: DataTypes.STRING,
  bairro:  DataTypes.STRING,
  municipio: DataTypes.STRING,
  estado: DataTypes.STRING,
  detalhes: DataTypes.STRING,
  termos: DataTypes.STRING

}, { sequelize, modelName: 'evento' });

// Sync models with database
sequelize.sync();

// Middleware for parsing request body
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// CRUD routes for Evento model
app.get('/eventos', async (req, res) => {
  try {
    
    const eventos = await Evento.findAll({
      order: [['data', 'ASC']]
    });
    res.json(eventos);
  } catch (error) {
    console.log(error);
    
  }
});

app.get('/eventos/:id', async (req, res) => {
  const evento = await Evento.findByPk(req.params.id);
  res.json(evento);
});

app.post('/eventos', async (req, res) => {
  const evento = await Evento.create(req.body);
  console.log({evento});
  
  res.json(evento);
});

app.put('/eventos/:id', async (req, res) => {
  const evento = await Evento.findByPk(req.params.id);
  if (evento) {
    await evento.update(req.body);
    res.json(evento);
  } else {
    res.status(404).json({ message: 'Evento not found' });
  }
});

app.delete('/eventos/:id', async (req, res) => {
  const evento = await Evento.findByPk(req.params.id);
  if (evento) {
    await evento.destroy();
    res.json({ message: 'Evento deleted' });
  } else {
    res.status(404).json({ message: 'Evento not found' });
  }
});

app.get('/tiposDeEventos', (req, res) => {

    const eventos = [
      
      {label:'Casamento', value: '1'},
      {label:'15 Anos', value: '2'},
      {label:'Festa Infantil', value: '3'},
      {label:'Batismo', value: '4'},
      {label:'Formatura', value: '5'},
      {label:'Ensaio', value: '6'},
      {label:'Empresarial', value: '7'},
    ]
  res.send(eventos)
})

// Start server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});