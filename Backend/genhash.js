const bcrypt = require('bcryptjs');

bcrypt.hash('yourStrongAdminPassword', 10).then(hash => {
  console.log("Hashed password:", hash);
});
