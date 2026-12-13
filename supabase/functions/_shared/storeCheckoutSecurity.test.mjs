import test from "node:test";
import assert from "node:assert/strict";
import {
  priceCartItems,
  validatePaidRazorpayOrder,
  validatePaymentOrderReference,
} from "./storeCheckoutSecurity.mjs";

const product = { id: "product-a", name: "Product A", base_price_inr: 1000, is_active: true };
const otherProduct = { id: "product-b", name: "Product B", base_price_inr: 500, is_active: true };
const matchingPlan = { id: "plan-a", product_id: "product-a", price_inr: 900, is_active: true };
const cheaperWrongPlan = { id: "plan-b", product_id: "product-b", price_inr: 100, is_active: true };

test("checkout rejects a cheaper plan belonging to another product", () => {
  assert.throws(() => priceCartItems([{
    product_id: product.id,
    plan_id: cheaperWrongPlan.id,
    quantity: 1,
    product,
    plan: cheaperWrongPlan,
  }]), /invalid product or plan/);
});

test("checkout prices a matching plan from server product data", () => {
  const result = priceCartItems([{
    product_id: product.id,
    plan_id: matchingPlan.id,
    quantity: 2,
    product,
    plan: matchingPlan,
  }]);

  assert.equal(result.subtotal, 1800);
  assert.equal(result.items[0].unitPrice, 900);
});

test("checkout rejects inactive products", () => {
  assert.throws(() => priceCartItems([{
    product_id: otherProduct.id,
    plan_id: null,
    quantity: 1,
    product: { ...otherProduct, is_active: false },
    plan: null,
  }]), /invalid product or plan/);
});

test("payment verification rejects another Razorpay order", () => {
  assert.throws(
    () => validatePaymentOrderReference({ razorpay_order_id: "order_correct" }, "order_other"),
    /does not belong/,
  );
});

test("payment verification accepts the stored Razorpay order", () => {
  assert.doesNotThrow(
    () => validatePaymentOrderReference({ razorpay_order_id: "order_correct" }, "order_correct"),
  );
});

test("payment verification rejects incomplete or underpaid provider orders", () => {
  const internalOrder = {
    id: "internal-order",
    order_number: "SETUPR-20261213-0001",
    razorpay_order_id: "order_correct",
    total_inr: 1180,
  };

  assert.throws(() => validatePaidRazorpayOrder({
    id: "order_correct",
    receipt: "SETUPR-20261213-0001",
    notes: { order_id: "internal-order" },
    currency: "INR",
    status: "paid",
    amount: 118000,
    amount_paid: 10000,
  }, internalOrder), /does not match/);
});

test("payment verification accepts an exact fully paid provider order", () => {
  const internalOrder = {
    id: "internal-order",
    order_number: "SETUPR-20261213-0001",
    razorpay_order_id: "order_correct",
    total_inr: 1180,
  };

  assert.doesNotThrow(() => validatePaidRazorpayOrder({
    id: "order_correct",
    receipt: "SETUPR-20261213-0001",
    notes: { order_id: "internal-order" },
    currency: "INR",
    status: "paid",
    amount: 118000,
    amount_paid: 118000,
  }, internalOrder));
});
