/** Runs once when the server starts: old form messages are deleted then, and once a day after that. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || !process.env.LEADS_DIR) return;
  const { deleteOldLeads } = await import("./lib/store");
  const clean = () =>
    deleteOldLeads()
      .then((names) => names.length > 0 && console.log(`Deleted old form messages: ${names.length} day(s)`))
      .catch((error) => console.error("Old form messages not deleted", error));
  await clean();
  setInterval(clean, 24 * 60 * 60 * 1000).unref();
}
