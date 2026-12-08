const { fetchWeatherForCity } = require("../lib/weather");

/**
 * Vercel Serverless Function handler for GET /api/weather?city=<name>.
 */
module.exports = async function handler(req, res) {
    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        return res.status(405).json({ error: "Method not allowed." });
    }

    const result = await fetchWeatherForCity(
        req.query?.city,
        process.env.OPENWEATHER_API_KEY
    );

    return res.status(result.status).json(result.body);
};
