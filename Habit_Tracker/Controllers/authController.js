const User = require('../Models/User');
const validateNewUser = require('../Hooks/Auth/ValidateNewUser');
const comparePassword = require('../Hooks/Auth/ComparePassword');

const register = async (req, res) => {
  try {
    const { fname, lname, email, password, birthday } = req.body;

    const validation = validateNewUser({ fname, lname, email, password, birthday });
    if (!validation.valid) {
      return res.status(400).json({ message: validation.message });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'This e-mail already in use for an account' });

    const newUser = await User.create({ fname, lname, email, password, birthday });

    res.status(201).json({
      message: 'Registration successful!',
      user: {
        id: newUser._id,
        fname: newUser.fname,
        lname: newUser.lname,   
        email: newUser.email,
        password: newUser.password,
        birthday: newUser.birthday
      },
      token: newUser.generateToken()
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}


const login = async (req, res) => {
 try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Kullanıcıyı bul
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'No User found with this email' });

    // Şifre kontrolü
    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // Token üret
    const token = user.generateToken();

    res.json({
      message: 'Login successful!',
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        birthday: user.birthday
      },
      token
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const logout = (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logout successful!' });
};



module.exports = {
  login,
  register,
  logout
};