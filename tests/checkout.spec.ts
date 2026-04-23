import { test, expect } from "@playwright/test";

test.describe("Parcours de Checkout SauceDemo", () => {
  test("L'utilisateur standard peut compléter une commande complète avec succès", async ({
    page,
  }) => {
    // LOGIN
    await page.goto("/");

    await page.locator('[data-test="username"]').fill("standard_user");
    await page.locator('[data-test="password"]').fill("secret_sauce");
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator(".title")).toHaveText("Products");

    // ADD PRODUCTS
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    const cartBadge = page.locator(".shopping_cart_badge");
    await expect(cartBadge).toHaveText("2");

    // CART VALIDATION
    await page.locator(".shopping_cart_link").click();
    await expect(page.locator(".title")).toHaveText("Your Cart");

    const cartItems = page.locator(".cart_item");
    await expect(cartItems).toHaveCount(2);

    const backpackItem = cartItems.filter({ hasText: "Sauce Labs Backpack" });
    await expect(backpackItem.locator(".cart_quantity")).toHaveText("1");
    await expect(backpackItem.locator(".inventory_item_price")).toBeVisible();

    const bikeLightItem = cartItems.filter({
      hasText: "Sauce Labs Bike Light",
    });
    await expect(bikeLightItem.locator(".cart_quantity")).toHaveText("1");
    await expect(bikeLightItem.locator(".inventory_item_price")).toBeVisible();

    // CHECKOUT INFO
    await page.locator('[data-test="checkout"]').click();
    await expect(page.locator(".title")).toHaveText(
      "Checkout: Your Information",
    );

    await page.locator('[data-test="firstName"]').fill("Anas");
    await page.locator('[data-test="lastName"]').fill("Ben Abdallah");
    await page.locator('[data-test="postalCode"]').fill("75014");
    await page.locator('[data-test="continue"]').click();

    // OVERVIEW VALIDATION
    await expect(page.locator(".title")).toHaveText("Checkout: Overview");

    await expect(page.locator(".cart_item")).toHaveCount(2);
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Bike Light")).toBeVisible();

    const itemTotalText = await page
      .locator(".summary_subtotal_label")
      .innerText();
    const taxText = await page.locator(".summary_tax_label").innerText();
    const totalText = await page.locator(".summary_total_label").innerText();

    const itemTotal = parseFloat(itemTotalText.replace(/[^0-9.]/g, ""));
    const tax = parseFloat(taxText.replace(/[^0-9.]/g, ""));
    const total = parseFloat(totalText.replace(/[^0-9.]/g, ""));

    expect(itemTotal).not.toBeNaN();
    expect(tax).not.toBeNaN();
    expect(total).not.toBeNaN();

    const calculatedTotal = itemTotal + tax;
    expect(Math.abs(calculatedTotal - total)).toBeLessThan(0.01);

    // ORDER COMPLETION
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator(".title")).toHaveText("Checkout: Complete!");

    await expect(page.locator(".complete-header")).toHaveText(
      "Thank you for your order!",
    );

    await expect(page.locator(".pony_express")).toBeVisible();

    const backHomeBtn = page.locator('[data-test="back-to-products"]');
    await expect(backHomeBtn).toBeVisible();
    await backHomeBtn.click();

    await expect(page.locator(".title")).toHaveText("Products");
  });
});
