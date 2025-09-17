const Restaurant = require('../models/restaurantModel');

exports.getAllRestaurants = async (req, res, next) => {
  const restaurants = await Restaurant.find();
  res.status(200).json({
    status: 'success',
    data: {
      restaurants: restaurants,
    },
  });
};

exports.getRestaurant = async (req, res, next) => {
  const restaurant = await Restaurant.findById(
    req.params.id
  );
  res.status(200).json({
    status: 'success',
    data: {
      restaurant: restaurant,
    },
  });
};
