import { createRequire } from "module";
import { coderApi,decoderApi } from "./src/api/_coderApi.js";
const require = createRequire(import.meta.url);

require('dotenv').config();

const express = require("express");

const PORT = process.env.PORT || 3001;

const app = express();
app.use(express.json());

app.listen(PORT, () => {
	console.log(`Server starting on port ${PORT}`);
});

coderApi(app);
decoderApi(app);


app.get('/api', (req, res) => {
	res.json({
		message: 'Hello from backend server'
	})
});