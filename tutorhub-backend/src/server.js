import { app } from "./app.js";
import { config } from "./config.js";

app.listen(config.port, (err) => {
  if (err) {
    console.error("Server gagal dijalankan:", err.message);
    process.exit(1);
  }
  console.log(`API TutorHub berjalan di http://localhost:${config.port}`);
});
