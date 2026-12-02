import { expect, test, type Page } from "@playwright/test";
import { DEFAULT_INVITATION_CONTENT } from "../src/types/invitation";

const api = "https://supabase.example.invalid";
const invitationId = "a0000000-0000-4000-8000-000000000001";
const ownerId = "a0000000-0000-4000-8000-000000000002";

async function expectNoHorizontalOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(await page.evaluate(() => window.innerWidth));
}

async function signInAsOwner(page: Page) {
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString("base64url");
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const token = [part({ alg: "HS256", typ: "JWT" }), part({ sub: ownerId, exp }), "test"].join(".");
  await page.addInitScript(({ token, ownerId, exp }) => localStorage.setItem("sb-supabase-auth-token", JSON.stringify({
    access_token: token,
    refresh_token: "mock-refresh",
    token_type: "bearer",
    expires_at: exp,
    user: { id: ownerId, aud: "authenticated", role: "authenticated" },
  })), { token, ownerId, exp });
}

test.beforeEach(async ({ page }) => {
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/, (route) => route.abort());
});

test("landing and sign-in support keyboard navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Sari la conținut" })).toBeFocused();
  await page.getByRole("link", { name: "Creează Invitația" }).click();
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  await expect(page.getByLabel("Parolă")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("guests submit an RSVP without signing in", async ({ page }) => {
  await page.route(api + "/rest/v1/rpc/get_public_invitation", (route) =>
    route.fulfill({ json: [{ id: invitationId, content: DEFAULT_INVITATION_CONTENT }] }),
  );
  await page.route(api + "/rest/v1/rsvp_responses", (route) => route.fulfill({ status: 201 }));
  await page.goto("/invite/sample-event");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.getByRole("textbox", { name: "Nume complet" }).fill("Invitat Test");
  await page.getByRole("button", { name: /Nu pot/ }).click();
  await page.getByRole("textbox", { name: "Telefon" }).fill("0700000000");
  const request = page.waitForRequest((req) => req.url().endsWith("/rsvp_responses") && req.method() === "POST");
  await page.getByRole("button", { name: /trimite confirmarea/i }).click();
  expect((await request).postDataJSON()).toMatchObject({
    invitation_id: invitationId,
    full_name: "Invitat Test",
    attendance: "no",
    adults: 0,
    children: 0,
    guest_names: [],
  });
  await expect(page.getByText("Am primit răspunsul tău.", { exact: false })).toBeVisible();
});

test("missing and failed public invitations show distinct feedback", async ({ page }) => {
  await page.route(api + "/rest/v1/rpc/get_public_invitation", (route) => route.fulfill({ json: [] }));
  await page.goto("/invite/not-found");
  await expect(page.getByRole("alert")).toHaveText("Invitație negăsită");

  await page.unroute(api + "/rest/v1/rpc/get_public_invitation");
  await page.route(api + "/rest/v1/rpc/get_public_invitation", (route) => route.fulfill({ status: 503 }));
  await page.goto("/invite/service-error");
  await expect(page.getByRole("alert")).toHaveText("Invitația nu a putut fi încărcată.");
});

test("protected routes send signed-out visitors to sign-in", async ({ page }) => {
  await page.goto("/admin/studio");
  await expect(page).toHaveURL(/\/auth$/);
  await expect(page.getByLabel("Email")).toBeVisible();
});

test("owners can add a Studio element and open its properties", async ({ page }) => {
  await signInAsOwner(page);
  await page.goto("/admin/studio");
  await expect(page.getByRole("textbox", { name: "Nume model" })).toBeVisible();
  const library = page.getByRole("button", { name: "Elemente și straturi" });
  if (await library.isVisible()) await library.click();
  await page.getByRole("button", { name: "Heading", exact: true }).click();
  const properties = page.getByRole("button", { name: "Proprietăți", exact: true });
  if (await properties.isVisible()) await properties.click();
  await expect(page.getByRole("textbox", { name: "Textul elementului" })).toHaveValue("Heading Text");
  await expectNoHorizontalOverflow(page);
});

test("owner dashboard, template library, editor and RSVP settings remain reachable", async ({ page }) => {
  await signInAsOwner(page);
  const event = {
    id: invitationId,
    user_id: ownerId,
    title: "Eveniment test",
    slug: "sample-event",
    created_at: "2030-01-01T00:00:00Z",
    is_template: false,
    content: DEFAULT_INVITATION_CONTENT,
  };
  await page.route(api + "/rest/v1/**", (route) => {
    const url = new URL(route.request().url());
    if (route.request().method() === "HEAD") {
      return route.fulfill({ status: 200, headers: { "content-range": "0-0/1" } });
    }
    const rows = url.pathname.endsWith("/invitations") && url.searchParams.get("is_template") !== "eq.true"
      ? [event]
      : [];
    const single = route.request().headers().accept?.includes("vnd.pgrst.object");
    return route.fulfill({ json: single && rows.length === 1 ? rows[0] : rows });
  });

  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.getByRole("link", { name: "Vezi template-uri", exact: true }).click();
  await expect(page.getByRole("heading", { name: /Template-uri/i }).first()).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.goto("/admin/invitations");
  await expect(page.getByRole("heading", { name: event.title })).toBeVisible();
  await page.getByRole("link", { name: "Editează" }).click();
  await expect(page.getByLabel("Titlul invitației")).toHaveValue(event.title);
  await page.getByRole("button", { name: "Secțiuni", exact: true }).click();
  await page.getByRole("button", { name: "Hero / Save the Date" }).click();
  await expect(page.getByLabel("Subtitlu")).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.goto("/admin/rsvp/" + invitationId);
  await expect(page.getByText("Niciun răspuns găsit.")).toBeVisible();
  await page.getByRole("link", { name: "Configurare Google Sheets" }).click();
  await expect(page.getByRole("heading", { name: /Google Sheets/i })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
