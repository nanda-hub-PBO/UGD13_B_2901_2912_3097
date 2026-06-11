require('dotenv').config();
const { fetchFilteredCargo } = require('./app/lib/data');

fetchFilteredCargo('', 1).then(data => {
  console.log("Data length:", data.length);
  console.log("First item:", data[0]);
}).catch(console.error);
