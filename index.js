
   const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const jadwal = {
  senin: [
    { jam: "07:00-08:00", mapel: "Matematika" },
    { jam: "08:00-09:00", mapel: "Fisika" }
  ],
  selasa: [
    { jam: "07:00-08:00", mapel: "Bahasa Indonesia" },
    { jam: "08:00-09:00", mapel: "Sejarah" }
  ],
  rabu: [
    { jam: "07:00-08:00", mapel: "Kimia" },
    { jam: "08:00-09:00", mapel: "Biologi" }
  ],
  kamis: [
    { jam: "07:00-08:00", mapel: "TIK" },
    { jam: "08:00-09:00", mapel: "Bahasa Inggris" }
  ],
  jumat: [
    { jam: "07:00-08:00", mapel: "Matematika" },
    { jam: "08:00-09:00", mapel: "Bahasa Indonesia" }
  ]
};

function getHariIndonesia() {
  const hari = new Date().getDay();

  const list = [
    "minggu",
    "senin",
    "selasa",
    "rabu",
    "kamis",
    "jumat",
    "sabtu"
  ];

  return list[hari];
}

app.post("/webhook", (req, res) => {

  const intent = req.body.queryResult.intent.displayName;

  if (intent === "jadwal_hari_ini") {

    const hari = getHariIndonesia();
    const data = jadwal[hari];

    if (!data) {
      return res.json({
        fulfillmentText: "Hari ini tidak ada jadwal."
      });
    }

    let teks = `Jadwal hari ${hari}:\n`;

    data.forEach(j => {
      teks += `${j.jam} — ${j.mapel}\n`;
    });

    return res.json({
      fulfillmentText: teks
    });
  }

  res.json({
    fulfillmentText: "Intent tidak dikenali"
  });

});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server jalan"));
