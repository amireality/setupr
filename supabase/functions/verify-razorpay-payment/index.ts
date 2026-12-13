import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  validatePaidRazorpayOrder,
  validatePaymentOrderReference,
} from "../_shared/storeCheckoutSecurity.mjs";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

async function verifySignature(
  orderId: string,
  paymentId: string,
  signature: string,
  secret: string
): Promise<boolean> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const data = encoder.encode(`${orderId}|${paymentId}`);
  const sig = await crypto.subtle.sign("HMAC", key, data);
  const expectedSignature = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return expectedSignature === signature;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace("Bearer ", "");
    const { data: claimsData, error: claimsError } = await supabase.auth.getClaims(token);
    if (claimsError || !claimsData?.claims) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const userId = claimsData.claims.sub;
    const userEmail = claimsData.claims.email;

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      order_id,
    } = await req.json();

    if (
      [razorpay_order_id, razorpay_payment_id, razorpay_signature, order_id]
        .some((value) => typeof value !== "string" || value.trim().length === 0)
    ) {
      return new Response(JSON.stringify({ error: "Invalid verification request" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Verify the signature before using privileged database access.
    const secret = Deno.env.get("RAZORPAY_KEY_SECRET")!;
    const isValid = await verifySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      secret
    );

    if (!isValid) {
      return new Response(
        JSON.stringify({ error: "Invalid payment signature" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { data: order, error: orderError } = await supabaseAdmin
      .from("store_orders")
      .select("id, order_number, razorpay_order_id, payment_id, payment_status, status, total_inr")
      .eq("id", order_id)
      .eq("user_id", userId)
      .single();

    if (orderError || !order) {
      return new Response(JSON.stringify({ error: "Order not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      validatePaymentOrderReference(order, razorpay_order_id);
    } catch {
      return new Response(JSON.stringify({ error: "Payment does not match this order" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Retrying the same verified callback is safe and does not resend emails.
    if (
      order.payment_status === "paid" &&
      order.status === "confirmed" &&
      order.payment_id === razorpay_payment_id
    ) {
      return new Response(
        JSON.stringify({ success: true, orderId: order_id, orderNumber: order.order_number }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (order.payment_status !== "pending" || order.status !== "pending") {
      return new Response(JSON.stringify({ error: "Order is not awaiting payment" }), {
        status: 409,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Confirm the provider order is fully paid for this exact internal order.
    const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID")!;
    const razorpayRes = await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpay_order_id)}`,
      {
        headers: {
          Authorization: "Basic " + btoa(`${razorpayKeyId}:${secret}`),
        },
      }
    );
    const razorpayOrder = await razorpayRes.json();

    if (!razorpayRes.ok) {
      console.error("Unable to retrieve Razorpay order, status:", razorpayRes.status);
      return new Response(JSON.stringify({ error: "Unable to confirm payment status" }), {
        status: 502,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      validatePaidRazorpayOrder(razorpayOrder, order);
    } catch {
      return new Response(JSON.stringify({ error: "Payment is incomplete or does not match this order" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // The pending predicates make confirmation atomic and prevent replay races.
    const { data: updatedOrder, error: updateError } = await supabaseAdmin
      .from("store_orders")
      .update({
        payment_id: razorpay_payment_id,
        payment_status: "paid",
        status: "confirmed",
      })
      .eq("id", order_id)
      .eq("user_id", userId)
      .eq("razorpay_order_id", razorpay_order_id)
      .eq("payment_status", "pending")
      .eq("status", "pending")
      .select("order_number")
      .single();

    if (updateError || !updatedOrder) {
      console.error("Order confirmation was not applied:", updateError?.code || "not_pending");
      return new Response(JSON.stringify({ error: "Order could not be confirmed" }), {
        status: 409,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await supabaseAdmin
      .from("store_cart_items")
      .delete()
      .eq("user_id", userId);

    // Send order confirmation email after the order is definitively confirmed.
    try {
      const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
      const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
      await fetch(`${supabaseUrl}/functions/v1/send-order-confirmation`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${serviceKey}`,
        },
        body: JSON.stringify({ orderId: order_id, userEmail }),
      });
    } catch (emailErr) {
      console.error("Failed to send confirmation email:", emailErr);
      // Don't fail the payment verification if email fails
    }

    return new Response(
      JSON.stringify({ success: true, orderId: order_id, orderNumber: updatedOrder.order_number }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: (error instanceof Error ? error.message : "") || "Verification failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
