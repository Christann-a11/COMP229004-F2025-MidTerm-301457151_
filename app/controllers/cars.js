let CarModel = require('../models/cars');

module.exports.getCar = async function (req, res, next) {
  try {
    let car = await CarModel.findOne({ _id: req.params.Id }); // matches router :Id
    res.json(car);
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.create = async function (req, res, next) {
  try {
    let car = req.body;

    let result = await CarModel.create(car); // pass car to create
    console.log(result);

    res.status(200);
    res.json({
      success: true,
      message: "Car created successfully.",
      carId: result._id
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

module.exports.getAll = async function (req, res, next) {
  try {
    let list = await CarModel.find();
    res.json(list);
  } catch (error) {
    console.log(error);
    next(error);
  }
}
module.exports.update = async function (req, res, next) {
  try {
    const updates = { ...req.body, updated: Date.now() };
    const id = req.params.Id.trim(); // remove any spaces

    const result = await CarModel.updateOne(
      { _id: id },
      { $set: updates }
    );

    console.log(result);

    if (result.modifiedCount > 0) {
      res.status(200).json({ success: true, message: "Car updated successfully." });
    } else {
      res.status(404).json({ success: false, message: "Car not found or no changes made." });
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
};


module.exports.remove = async function (req, res, next) {
  try {
    let result = await CarModel.deleteOne({_id: req.params.Id});
    console.log(result);

    if (result.deletedCount > 0) {
      res.status(200);
      res.json({
        success: true,
        message: "Car deleted successfully."
      });
    } else {
      throw new Error('Car not deleted. Are you sure it exists?');
    }
  } catch (error) {
    console.log(error);
    next(error);
  }
}
