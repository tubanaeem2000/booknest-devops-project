const { app } = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`BookNest app running on port ${PORT} (build ${process.env.BUILD_NUMBER || 'local'})`);
});
