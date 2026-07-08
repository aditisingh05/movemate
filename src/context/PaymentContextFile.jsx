import React, { createContext, useState } from 'react'
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from '../utils/apiPaths';
import { toast } from 'react-toastify';

export const PaymentContext = createContext();

const PaymentContextFile = ({ children }) => {
  const [loading, setLoading] = useState(false);

  const collateralPayment = async (data) => {
    try {
      setLoading(true);

      // 1) create the order on your backend
      const { data: orderResponse } = await axiosInstance.post(
        API_PATHS.PAYMENT.COLLATERAL_ORDER,
        { data }
      );

      if (!orderResponse.success) {
        toast.error("Failed to initiate payment order");
        return null;
      }

      const {
        order: { id: order_id, amount, currency },
        travelId,
        luggageId,
        paymentId,
        matchedId,
        userId,
      } = orderResponse;

      // 2) configure Razorpay
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount,
        currency,
        name: "MoveMate",
        description: "Collateral Payment",
        order_id,

        // 3) called by Razorpay when the user completes payment
        handler: async (razorpayResponse) => {
          try {
            const verifyPayload = {
              ...razorpayResponse,
              travelId,
              userId,
              amount,
              luggageId,
              type: "collateral",
              direction: "toPlatform",
              matchedId,
              paymentId,
            };
            const { data: verify } = await axiosInstance.post(
              API_PATHS.PAYMENT.COLLATERAL_PAYMENT,
              verifyPayload
            );

            if (verify.success) {
              toast.success("Payment verified successfully!");
              // now that everything is done, refresh
              window.location.reload();
            } else {
              toast.error("Payment verification failed on server.");
            }
          } catch (verifyError) {
            console.error("Error verifying payment:", verifyError);
            toast.error("Payment verification failed.");
          } finally {
            setLoading(false);
          }
        },

        // 4) optional: handle failures
        modal: {
          ondismiss: () => {
            setLoading(false);
            toast.info("Payment popup closed.");
          },
        },
      };

      // 5) open the Razorpay modal
      const rzp = new window.Razorpay(options);
      rzp.open();

      return rzp;
    } catch (error) {
      console.error("Error placing order:", error);
      toast.error("Error initiating payment.");
      setLoading(false);
      return null;
    }
  };

  const handleLuggagePayment = async (data) => {
    try {
      console.log("Starting luggage payment…");
      setLoading(true);
      // const luggageid=data.luggageId;

      // 1) Create the order
      const orderResponse = await axiosInstance.post(
        API_PATHS.PAYMENT.LUGGAGE_ORDER,
        { data }
      );
      console.log("orderr ------>", orderResponse)

      if (!orderResponse.data.success) {
        toast.error("Failed to initiate payment order");
        return null;
      }
      const order1 = orderResponse;
      console.log(order1, 'ajambamaamb');
      // 2) Destructure order details
      const {
        order: { id: order_id, amount, currency },
        luggageId,
        paymentId,
        matchedId,
        userId,
      } = orderResponse.data;

      // 3) Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount,
        currency,
        name: "Movemate",
        description: "Luggage Payment",
        order_id,

        handler: async (razorpayResponse) => {
          // Called when payment succeeds
          try {
            const verifyPayload = {
              ...razorpayResponse,
              matchedId,
              userId,
              amount,
              luggageId,
              type: "luggage",         // <-- use 'luggage'
              direction: "toPlatform",
              paymentId,
            };

            const { data: verify } = await axiosInstance.post(
              API_PATHS.PAYMENT.LUGGAGE_PAYMENT,
              verifyPayload
            );
            console.log(verify, 'Here you’re using JS object‐destructuring to pull out the data field from the Axios response and renaming it to verify.')
            if (verify.success) {
              toast.success("Payment verified successfully!");
            } else {
              toast.error("Server failed to verify payment.");
            }
          } catch (verifyError) {
            console.error("Error verifying payment:", verifyError);
            toast.error("Payment verification failed.");
          } finally {
            setLoading(false);
          }
        },

        modal: {
          // Called if user closes the payment popup without paying
          ondismiss: () => {
            setLoading(false);
            toast.info("Payment cancelled.");
          },
        },
      };

      // 4) Open the Razorpay modal
      const rzp = new window.Razorpay(options);
      rzp.open();

      return rzp;
    } catch (error) {
      console.error("Error initiating order:", error);
      toast.error("Error placing order.");
      setLoading(false);
      return null;
    }
  };



  return (
    <PaymentContext.Provider value={{ collateralPayment, handleLuggagePayment, loading }}>
      {children}
    </PaymentContext.Provider>
  );
}

export default PaymentContextFile;
