import { baseApi } from "../api/base/baseApi";
import cartReducer from "./cartSlice";

export const reducer = {
    [baseApi.reducerPath]: baseApi.reducer,
    cart: cartReducer,
}