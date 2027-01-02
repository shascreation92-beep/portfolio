/**
 * Runs when the server starts: checks the folder for leads and deletes old form messages, then once a day.
 * The host may stop the site when nobody visits, so the start is what the deletion relies on.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { checkFolder, deleteOldLeads } = await import("./lib/store");
  const clean = async () => {
    try {
      await checkFolder();
      const names = await deleteOldLeads();
      if (names.length > 0) console.log(`Deleted old form messages: ${names.length} day(s)`);
    } catch (error) {
      console.error("The folder for leads does not work, so forms will fail", error);
    }
  };
  await clean();
  setInterval(clean, 24 * 60 * 60 * 1000).unref();
}
