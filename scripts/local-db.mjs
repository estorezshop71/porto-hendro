import EmbeddedPostgres from "embedded-postgres";

const direktori = "C:/Users/hendro/AppData/Local/Temp/opencode/pgdata";

const pg = new EmbeddedPostgres({
  databaseDir: direktori,
  user: "postgres",
  password: "postgres",
  port: 55432,
  persistent: true,
  autoRehydrateSymlinks: true,
});

let started = false;

try {
  await pg.initialise();
} catch {
  // Cluster sudah pernah dibuat.
}

try {
  await pg.start();
  started = true;
  console.log("PostgreSQL lokal siap di port 55432.");
} catch (error) {
  console.error(
    "PostgreSQL lokal gagal dijalankan:",
    error instanceof Error ? error.message : error,
  );
}

if (started) {
  try {
    await pg.createDatabase("portofolio");
    console.log("Database portofolio siap.");
  } catch {
    // Database sudah ada.
  }
}

const keepAlive = setInterval(() => {}, 60 * 60 * 1000);

async function shutdown() {
  clearInterval(keepAlive);
  if (started) {
    await pg.stop();
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
