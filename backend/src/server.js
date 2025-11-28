const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mockDataRoutes = require('./routes/mockDataRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', mockDataRoutes);

app.get('/', (req, res) => {
  res.send('AutoLead Intelligence Dashboard API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
