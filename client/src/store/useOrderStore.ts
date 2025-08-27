import { CheckoutSessionRequest, OrderState } from "@/types/orderType"
import axios from "axios";
import {create} from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

const API_END_POINT:string="http://localhost:8000/api/v1/order";

export const useOrderStore = create<OrderState>()(persist((set)=>({
    loading:false,
    orders:[],
 createCheckOutSession: async () => {
  try {
    set({ loading: true });

    const response = await axios.post(
      "http://localhost:8000/api/v1/payment/checkout",
      {
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: { name: "Sample Product" },
              unit_amount: 5000, // $50 in cents
            },
            quantity: 1,
          },
        ],
      },
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.data?.url) {
      window.location.href = response.data.url;
    } else {
      console.error("Stripe session URL not found in response");
    }

    set({ loading: false });
  } catch (error: any) {
    console.error(
      "Error creating checkout session:",
      error?.response?.data || error.message
    );
    set({ loading: false });
  }
},



    getOrderDetails:async ()=>{
        try {
            set({loading:true});
            const response=await axios.get(`${API_END_POINT}/`);
            set({loading:false,orders:response.data.orders});
        } catch (error) {
            set({loading:false});
        }
    }
}),{
    name:'order-name',
    storage:createJSONStorage(()=>localStorage)
}))