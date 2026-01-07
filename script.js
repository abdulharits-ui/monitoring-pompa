const channelID = 3221854;

// ganti jumlah data
function ubahData(jumlah) {
  document.getElementById("arus").src =
    `https://thingspeak.com/channels/${channelID}/charts/1?results=${jumlah}`;

  document.getElementById("tegangan").src =
    `https://thingspeak.com/channels/${channelID}/charts/2?results=${jumlah}`;

  loadTable(jumlah);
}

// ambil data untuk tabel
function loadTable(jumlah) {
  fetch(`https://api.thingspeak.com/channels/${channelID}/feeds.json?results=${jumlah}`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#dataTable tbody");
      tbody.innerHTML = "";

      data.feeds.forEach((row, i) => {
        const arus = parseFloat(row.field1);
        const tegangan = parseFloat(row.field2);
        const daya = (!isNaN(arus) && !isNaN(tegangan)) ? (arus * tegangan).toFixed(2) : "-";

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${i + 1}</td>
          <td>${new Date(row.created_at).toLocaleString()}</td>
          <td>${row.field1 ?? "-"}</td>
          <td>${row.field2 ?? "-"}</td>
          <td>${daya}</td>
        `;
        tbody.appendChild(tr);
      });
    });
}

// load awal
loadTable(60);
