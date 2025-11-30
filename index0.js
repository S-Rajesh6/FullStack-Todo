const app = require('./app');
const PORT = process.env.PORT || 1100;

//listen to server
app.listen(PORT,()=>{
console.log("running on port 1100");
});