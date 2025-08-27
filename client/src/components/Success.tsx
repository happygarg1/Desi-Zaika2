import { IndianRupee, CheckCircle2 } from "lucide-react";
import { Separator } from "./ui/separator";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useOrderStore } from "@/store/useOrderStore";
import { useEffect, useState } from "react";
import { CartItem } from "@/types/cartType";
import { motion } from "framer-motion";
import Confetti from "react-confetti";

const Success = () => {
  const { orders, getOrderDetails } = useOrderStore();
  const [showConfetti, setShowConfetti] = useState(true);

  // Get window size for confetti
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    getOrderDetails();

    // Hide confetti after 3 seconds
    const timer = setTimeout(() => setShowConfetti(false), 3000);

    // Update window size on resize
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, [getOrderDetails]);

  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="font-bold text-2xl text-gray-700 dark:text-gray-300">
          Order not found
        </h1>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 to-pink-100 dark:from-gray-900 dark:to-gray-800 px-4">
      {showConfetti && (
        <Confetti width={windowSize.width} height={windowSize.height} />
      )}

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 max-w-lg w-full"
      >
        <div className="text-center mb-6">
          <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            🎉 Your Order is Confirmed!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Thank you for shopping with us. Your items will be at your doorstep soon!
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
            Order Summary
          </h2>

          {orders.map((order: any, index: number) => (
            <div key={index} className="mb-4">
              {order.cartItems.map((item: CartItem, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex justify-between items-center mb-2 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg"
                >
                  <div className="flex items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-md object-cover"
                    />
                    <h3 className="ml-4 text-gray-800 dark:text-gray-200 font-medium text-lg">
                      {item.name}
                    </h3>
                  </div>
                  <div className="flex items-center text-gray-800 dark:text-gray-200">
                    <IndianRupee />
                    <span className="text-lg">{item.price}</span>
                  </div>
                </motion.div>
              ))}
              <Separator className="my-4" />
            </div>
          ))}
        </div>

        <Link to="/">
          <Button className="bg-orange hover:bg-hoverOrange w-full py-3 rounded-md shadow-lg text-lg">
            🛍 Continue Shopping
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default Success;