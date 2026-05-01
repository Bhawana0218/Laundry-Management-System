import mongoose, { type Document } from "mongoose";
import type { IOrder } from "../types/order.types.js";
export interface OrderDocument extends IOrder, Document {
}
export declare const OrderModel: mongoose.Model<OrderDocument, {}, {}, {}, mongoose.Document<unknown, {}, OrderDocument, {}, mongoose.DefaultSchemaOptions> & OrderDocument & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, OrderDocument>;
//# sourceMappingURL=Order.model.d.ts.map