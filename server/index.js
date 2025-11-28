import express from 'express';
import dotenv from 'dotenv';
import { graphqlHTTP } from 'express-graphql';
import colors from 'colors';

import connectDB from './config/db.js';
import schema from './schema/schema.js';


dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

connectDB();

app.use('/graphql', graphqlHTTP({
    schema,
    graphiql: process.env.NODE_ENV === 'development'
}));

app.listen(PORT, console.log(`Server running on port: ${PORT}`));
