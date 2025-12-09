
const url = "http://147.93.72.212:3003/api/admin/flag";


const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "application/json",
  "Referer": "http://147.93.72.212:8085/admin"
};

async function run() {
  try {
    const response = await fetch(url, { method: "GET", headers: headers });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Request failed:", error);
  }
}

run();
