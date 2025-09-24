const Users = require("../models/users");

const addNewUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = await Users.create({
      username,
      email,
      password
    });
    console.log(`User ${username} added`);
    res.status(201).send(`User ${username} added`);
  } catch (error) {
    if (error.message === "Validation error") {
      console.log(`An acount with email id ${req.body.email} already exist`);
      res
        .status(409)
        .send(`An acount with email id ${req.body.email} already exist`);
      return;
    }
    console.log(`An error occured in userController file: ${error.message}`);
    res
      .status(500)
      .send(`An error occured in userController file: ${error.message}`);
  }
};

module.exports = {
  addNewUser
};
