const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const demandsRoutes = require('./routes/demands.routes');
const commentsRoutes = require('./routes/comments.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/demands', demandsRoutes);
app.use('/api/comments', commentsRoutes); // Will use for global comment routes if needed, otherwise nested in demands

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erro interno do servidor' });
});

module.exports = app;
