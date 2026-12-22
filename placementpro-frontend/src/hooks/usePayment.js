import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import loadRazorpay from "@/utils/loadRazorpay";
import {
  createOrder,
  verifyPayment
} from "@/api/payment.api";

export default function usePayment() {

  const navigate = useNavigate();

  const startPayment = async (plan) => {

    try {

      const loaded = await loadRazorpay();

      if (!loaded) {
        toast.error("Failed to load Razorpay.");
        return;
      }

      const order = await createOrder(plan);

      const options = {

        key: order.key,

        amount: order.amount,

        currency: order.currency,

        order_id: order.orderId,

        name: "PlacementPro AI",

        description: "Premium Subscription",

        handler: async (response) => {

          try {

            await verifyPayment(response);

            toast.success("🎉 Welcome to PlacementPro Pro!");

            navigate("/dashboard");

          } catch (error) {

            toast.error(
              error.response?.data?.message ||
              "Payment verification failed."
            );

          }

        },

        theme: {
          color: "#7C3AED"
        }

      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();

    }

    catch (error) {

      if (error.response?.status === 400) {

        toast.error(
          error.response?.data?.message || "Unable to process payment."
        );

        return;

      }

      console.error("Payment error:", error);
      toast.error(error.response?.data?.message || "Unable to start payment.");

    }

  };

  return {

    startPayment

  };

}