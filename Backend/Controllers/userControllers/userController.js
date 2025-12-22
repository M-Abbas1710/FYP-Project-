import userModel from '../../Database/user.js'

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({
        message: "Email already registered"
      });
    }

    const newUser = await userModel.create({
      name,
      email,
      password,
      role
    });
   console.log(newUser);
    res.status(201).send({
      message: "User Created Successfully",
      user: newUser
    });

  } catch (error) {
    console.error(error);
    res.status(500).send({
      message: "Server Error",
      error: error.message
    });
  }
};


export  {registerUser};