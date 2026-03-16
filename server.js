const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const API_KEY = "ee538a55-3df0-44f7-80f5-2dde9f6f67bd";

app.post("/submit", async (req, res) => {
    try {

        const {
            first_name,
            last_name,
            dob,
            gender,
            zip,
            caller_number
        } = req.body;

        const apiUrl = `https://retreaverdata.com/data_writing`;

        const response = await axios.post(apiUrl, null, {
            params: {
                key: API_KEY,
                caller_number: caller_number,
                first_name: first_name,
                last_name: last_name,
                dob: dob,
                zip: zip,
                gender: gender
            }
        });

        res.json({
            success: true,
            apiResponse: response.data
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            error: "Failed to send data"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});