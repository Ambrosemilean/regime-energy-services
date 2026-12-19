export default async function run(page, ui) {
  // Compare the request headers the deployed page uses for the password
  // grant — a wrong/stale publishable key shows up here.
  const reqs = [];
  page.on("request", (r) => {
    if (r.url().includes("grant_type=password")) {
      reqs.push({
        apikey: r.headers()["apikey"] || r.headers()["apikey".toUpperCase()],
        url: r.url(),
      });
    }
  });
  await page.getByLabel("Email or Phone").fill("ikennaambrose60@gmail.com");
  await page.getByLabel("Password").fill("TempTestPass123!");
  await page.getByRole("button", { name: /sign in/i }).click();
  await page.waitForTimeout(8000);
  return { reqs };
}
