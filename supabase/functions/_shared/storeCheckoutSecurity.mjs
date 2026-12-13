export class StoreCheckoutValidationError extends Error {
  constructor(message = "Your cart contains an invalid product or plan. Please review it before checkout.") {
    super(message);
    this.name = "StoreCheckoutValidationError";
  }
}

export function priceCartItems(cartItems) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new StoreCheckoutValidationError("Your cart is empty.");
  }

  let subtotal = 0;
  const items = cartItems.map((item) => {
    const quantity = Number(item?.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new StoreCheckoutValidationError();
    }

    if (
      !item.product ||
      item.product.id !== item.product_id ||
      item.product.is_active !== true
    ) {
      throw new StoreCheckoutValidationError();
    }

    if (item.plan_id) {
      if (
        !item.plan ||
        item.plan.id !== item.plan_id ||
        item.plan.product_id !== item.product_id ||
        item.plan.is_active !== true
      ) {
        throw new StoreCheckoutValidationError();
      }
    }

    const unitPrice = Number(
      item.plan_id ? item.plan.price_inr : item.product.base_price_inr,
    );
    const totalPrice = unitPrice * quantity;
    if (!Number.isFinite(unitPrice) || unitPrice < 0 || !Number.isFinite(totalPrice)) {
      throw new StoreCheckoutValidationError();
    }

    subtotal += totalPrice;
    return { ...item, quantity, unitPrice, totalPrice };
  });

  if (!Number.isFinite(subtotal)) {
    throw new StoreCheckoutValidationError();
  }

  return { items, subtotal };
}

export function validatePaymentOrderReference(order, razorpayOrderId) {
  if (!order?.razorpay_order_id || order.razorpay_order_id !== razorpayOrderId) {
    throw new Error("This payment does not belong to the selected order.");
  }
}

export function validatePaidRazorpayOrder(razorpayOrder, internalOrder) {
  const expectedAmount = Math.round(Number(internalOrder.total_inr) * 100);
  const valid =
    razorpayOrder?.id === internalOrder.razorpay_order_id &&
    razorpayOrder?.receipt === internalOrder.order_number &&
    razorpayOrder?.notes?.order_id === internalOrder.id &&
    razorpayOrder?.currency === "INR" &&
    razorpayOrder?.status === "paid" &&
    Number(razorpayOrder?.amount) === expectedAmount &&
    Number(razorpayOrder?.amount_paid) === expectedAmount;

  if (!valid) {
    throw new Error("The completed payment does not match this order.");
  }
}
