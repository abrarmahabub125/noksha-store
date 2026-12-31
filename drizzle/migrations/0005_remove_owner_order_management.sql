DROP POLICY "Owners update fulfillment status" ON public.orders;
DROP POLICY "Customers read own orders and owners read all" ON public.orders;
CREATE POLICY "Customers can read their own orders" ON public.orders
  FOR SELECT TO authenticated
  USING (user_id = (select auth.uid()));
REVOKE UPDATE(status) ON public.orders FROM authenticated;

DROP POLICY "Read accessible order items" ON public.order_items;
CREATE POLICY "Customers can read items from their own orders" ON public.order_items
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.orders
    WHERE orders.id = order_items.order_id
      AND orders.user_id = (select auth.uid())
  ));

DROP FUNCTION public.has_role(uuid, public.app_role);
DROP TABLE public.user_roles;
DROP TYPE public.app_role;
