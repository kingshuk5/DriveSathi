"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export interface PaymentGatewayProps {
  amount: number
  rideId: string
  passengerId: string
  pickupLocation: string
  dropLocation: string
  onPaymentSuccess: (paymentId: string) => void
  onPaymentError: (error: string) => void
}

export function PaymentGateway({
  amount,
  rideId,
  passengerId,
  pickupLocation,
  dropLocation,
  onPaymentSuccess,
  onPaymentError,
}: PaymentGatewayProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handlePayment = async () => {
    setIsProcessing(true)
    setPaymentStatus("processing")

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock success
      const mockPaymentId = `PAY-${Date.now()}`
      setPaymentStatus("success")
      onPaymentSuccess(mockPaymentId)
    } catch (error) {
      setPaymentStatus("error")
      const message = error instanceof Error ? error.message : "Payment failed"
      setErrorMessage(message)
      onPaymentError(message)
    } finally {
      setIsProcessing(false)
    }

    /*
    // try {
    //   // Initialize Razorpay
    //   const scriptId = document.getElementById("razorpay-script")
    //   if (!scriptId) {
    //     const script = document.createElement("script")
    //     script.src = "https://checkout.razorpay.com/v1/checkout.js"
    //     script.id = "razorpay-script"
    //     document.body.appendChild(script)
    //   }

    //   // Get Razorpay key from env
    //   const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY

    //   const options = {
    //     key,
    //     amount: amount * 100, // Razorpay expects amount in paise
    //     currency: "INR",
    //     name: "DriveSathi",
    //     description: `Ride from ${pickupLocation} to ${dropLocation}`,
    //     order_id: rideId,
    //     handler: async function (response: any) {
    //       try {
    //         const verifyResponse = await fetch(
    //           `${process.env.NEXT_PUBLIC_API_URL}/api/payments/verify`,
    //           {
    //             method: "POST",
    //             headers: { "Content-Type": "application/json" },
    //             body: JSON.stringify({
    //               orderId: rideId,
    //               paymentId: response.razorpay_payment_id,
    //               signature: response.razorpay_signature,
    //             }),
    //           }
    //         )
    //         if (verifyResponse.ok) {
    //           setPaymentStatus("success")
    //           onPaymentSuccess(response.razorpay_payment_id)
    //         } else {
    //           throw new Error("Payment verification failed")
    //         }
    //       } catch (err) {
    //         setPaymentStatus("error")
    //         setErrorMessage("Payment verification failed")
    //         onPaymentError("Payment verification failed")
    //       }
    //     },
    //     prefill: {
    //       email: passengerId,
    //       contact: "9999999999",
    //     },
    //     theme: {
    //       color: "#3b82f6",
    //     },
    //   }

    //   if (window.Razorpay) {
    //     const razorpay = new window.Razorpay(options)
    //     razorpay.open()
    //   }
    // } catch (error) {
    //   setPaymentStatus("error")
    //   const message = error instanceof Error ? error.message : "Payment failed"
    //   setErrorMessage(message)
    //   onPaymentError(message)
    // } finally {
    //   setIsProcessing(false)
    // }
    */
  }

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-bold mb-4">Payment Summary</h3>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">From</span>
          <span className="font-medium">{pickupLocation}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">To</span>
          <span className="font-medium">{dropLocation}</span>
        </div>
        <div className="border-t pt-3">
          <div className="flex justify-between text-lg font-bold">
            <span>Total Amount</span>
            <span className="text-blue-600">₹{amount}</span>
          </div>
        </div>
      </div>

      {paymentStatus === "success" && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-green-800">Payment Successful</p>
            <p className="text-sm text-green-700">Your payment has been processed successfully</p>
          </div>
        </div>
      )}

      {paymentStatus === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-red-800">Payment Failed</p>
            <p className="text-sm text-red-700">{errorMessage}</p>
          </div>
        </div>
      )}

      <Button
        onClick={handlePayment}
        disabled={isProcessing || paymentStatus === "success"}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white"
      >
        {isProcessing ? "Processing..." : paymentStatus === "success" ? "Payment Complete" : `Pay ₹${amount}`}
      </Button>
    </div>
  )
}
