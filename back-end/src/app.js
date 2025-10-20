const express = require('express');
const morgan = require('morgan');
const routes = require('./routes');
const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.use('/api', routes);

app.get('/', (req, res) => res.json({ message: 'Ads Manager API' }));

// basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;
