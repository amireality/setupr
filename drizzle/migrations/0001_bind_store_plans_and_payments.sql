ALTER TABLE public.store_orders
  ADD COLUMN IF NOT EXISTS razorpay_order_id text;

UPDATE public.store_orders
SET razorpay_order_id = payment_id
WHERE payment_provider = 'razorpay'
  AND payment_status = 'pending'
  AND payment_id LIKE 'order_%'
  AND razorpay_order_id IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS store_orders_razorpay_order_id_unique
  ON public.store_orders (razorpay_order_id)
  WHERE razorpay_order_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS store_orders_payment_id_unique
  ON public.store_orders (payment_id)
  WHERE payment_id IS NOT NULL;

CREATE OR REPLACE FUNCTION public.validate_store_item_plan()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NEW.plan_id IS NOT NULL AND NOT EXISTS (
    SELECT 1
    FROM public.store_product_plans
    WHERE id = NEW.plan_id
      AND product_id = NEW.product_id
  ) THEN
    RAISE EXCEPTION 'Selected plan does not belong to selected product';
  END IF;

  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_store_cart_item_plan
BEFORE INSERT OR UPDATE OF product_id, plan_id ON public.store_cart_items
FOR EACH ROW
EXECUTE FUNCTION public.validate_store_item_plan();

CREATE TRIGGER validate_store_order_item_plan
BEFORE INSERT OR UPDATE OF product_id, plan_id ON public.store_order_items
FOR EACH ROW
EXECUTE FUNCTION public.validate_store_item_plan();
