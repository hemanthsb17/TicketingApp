const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(
  'mongodb://localhost:27017/ticketDB'
)
.then(() => {
  console.log("MongoDB connected...");
})
.catch((err) => {
  console.log(err);
});

// Routes
const ticketRoute = require('./routers/TicketRouters');

app.use('/api/ticket', ticketRoute);

// Server
app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});