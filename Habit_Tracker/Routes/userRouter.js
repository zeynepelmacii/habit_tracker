const {Router} = require('express');
const { sayHi } = require('../Controllers/userController');

const router = Router();

router.get('/sayHi', (req, res) => {
 sayHi(req, res);
})


module.exports = router;

