import assert from "node:assert/strict";
import test from "node:test";
import { formatPrice, planFor, pricingPlans, shortPrice } from "./pricing";

test("starting prices are set in RON and EUR", () => {
  const plans = Object.fromEntries(pricingPlans.map((plan) => [plan.id, plan]));

  assert.equal(plans.health?.ron.kind, "free");
  assert.equal(plans.health?.eur.kind, "free");
  assert.equal(plans.site?.ron.amount, 3900);
  assert.equal(plans.redesign?.ron.amount, 4900);
  assert.equal(plans.store?.ron.amount, 8900);
  assert.equal(plans.audit?.ron.amount, 450);
  assert.equal(plans.performance?.ron.amount, 900);
  assert.equal(plans.fix?.ron.amount, 350);
  assert.equal(plans.care?.ron.amount, 299);
  assert.equal(plans.care?.ron.period, "month");
  assert.equal(plans.woo?.ron.amount, 599);
  assert.equal(plans.woo?.ron.period, "month");
  assert.equal(plans.custom?.ron.kind, "quote");
  assert.equal(plans.custom?.eur.kind, "quote");

  for (const plan of pricingPlans) {
    assert.equal(plan.eur.kind, plan.ron.kind);
    assert.equal(plan.eur.period, plan.ron.period);
    if (plan.ron.kind === "from") {
      assert.equal(typeof plan.eur.amount, "number");
      // EUR stays close to the RON price at about 5 RON per EUR.
      const ratio = (plan.ron.amount ?? 0) / (plan.eur.amount ?? 1);
      assert.ok(ratio > 4.5 && ratio < 5.5, `${plan.id}: ${ratio}`);
    }
  }
});

test("prices are formatted per language", () => {
  assert.equal(formatPrice({ kind: "from", amount: null }, "en", "EUR"), "Confirmed on request");
  assert.equal(formatPrice({ kind: "from", amount: 450 }, "ro", "RON"), "De la 450 RON");
  assert.equal(formatPrice({ kind: "from", amount: 3900 }, "ro", "RON"), "De la 3.900 RON");
  assert.equal(formatPrice({ kind: "from", amount: 1790 }, "en", "EUR"), "Starting at 1,790 EUR");
  assert.equal(formatPrice({ kind: "from", amount: 60, period: "month" }, "en", "EUR"), "Starting at 60 EUR / month");
  assert.equal(shortPrice("businessSite", "ro"), "de la 3.900 RON");
  assert.equal(shortPrice("store", "en"), "from 1,790 EUR");
  assert.equal(shortPrice("development", "ro"), "de la 3.900 RON");
  assert.equal(planFor("redesign")?.id, "redesign");
});
