import { expect, test } from "@playwright/test";

test("landing, hydration, theme, navigation and contact", async ({ page }, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("La esencia de la humanidad");
  await expect(page.getByRole("link", { name: "Adquirir el dominio humani.dad", exact: true }).first())
    .toHaveAttribute("href", /^https:\/\/wa\.me\/381641409093\?text=/);
  await page.getByRole("button", { name: "Activar modo oscuro" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.getByRole("button", { name: "Activar modo claro" })).toBeVisible();
  if (info.project.name === "desktop") {
    await page.getByRole("button", { name: "Activar modo claro" }).click();
    await expect(page.locator("html")).toHaveClass(/light/);
  }
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page.locator("#hero-title")).toHaveCSS("opacity", "1");
  await page.screenshot({ path: info.outputPath(`landing-${info.project.name}.png`) });

  if (info.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menú" }).click();
    await page.locator("#mobile-menu").getByRole("link", { name: "Adquirir" }).click();
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
  } else {
    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Adquirir" }).click();
  }
  await expect(page).toHaveURL(/#adquirir$/);
  await expect(page.locator("#adquirir")).toBeInViewport();
  expect(errors).toEqual([]);
});

test("Spanish metadata and image responses from the tested deployment", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page).toHaveTitle("humani.dad — Dominio premium en venta");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /adquisición premium/);
  // Inspect the existing canonical as text. Never follow it to the separate Vite project.
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://humani.dad");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  const og = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(new URL(og!).pathname).toBe("/opengraph-image");
  for (const [path, width, height] of [["/opengraph-image", 1200, 630], ["/icon", 32, 32]] as const) {
    const image = await request.get(path, { maxRedirects: 0 });
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toMatch(/^image\/png/);
    const png = await image.body();
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height]);
  }
  expect((await request.get("/missing-pilot-page", { maxRedirects: 0 })).status()).toBe(404);
});
