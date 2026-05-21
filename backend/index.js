const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

app.post("/distance", (req, res) => {
  const { lat1, lon1, lat2, lon2 } = req.body;

  const distanceKm = haversine(lat1, lon1, lat2, lon2);

  res.json({
    km: distanceKm,
    miles: distanceKm * 0.621371,
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
