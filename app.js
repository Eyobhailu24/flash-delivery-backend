const express = require('express');
const morgan = require('morgan');
const RestaurantRouter = require('./routes/restaurantRoutes');
const UserRouter = require('./routes/userRoutes');
const OrderRouter = require('./routes/orderRoutes');
const cors = require('cors');

const app = express();

app.use(express.json());

app.use(cors());



app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
})

app.use(morgan('dev'));

app.use('/api/v1/restaurants', RestaurantRouter);
app.use('/api/v1/users', UserRouter); 
app.use('/api/v1/orders', OrderRouter); 

module.exports = app;
