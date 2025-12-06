const validateNewUser = ({ fname, lname, email, password, birthday }) => {
  if (!email || !password || !fname || !lname) {
    return { valid: false, message: 'All fields are required' };
  }

  // Email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, message: 'Invalid email format' };
  }

  // Password regex
  const passwordRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{6,}$/;
  if (!passwordRegex.test(password)) {
    return { 
      valid: false, 
      message: 'Password must be at least 6 characters and include at least 1 special character'
    };
  }

  // Birthday check (optional)
  if (birthday) {
    const [day, month, year] = birthday.split('-');
    const parsedDate = new Date(`${year}-${month}-${day}`);
    if (isNaN(parsedDate.getTime())) {
      return { valid: false, message: 'Invalid birthday format' };
    }
  }

  return { valid: true };
};

module.exports = validateNewUser;