const sayHi = (req, res) => {
  res.json({ message: 'Hi there!' });
}


module.exports = {
  sayHi
};