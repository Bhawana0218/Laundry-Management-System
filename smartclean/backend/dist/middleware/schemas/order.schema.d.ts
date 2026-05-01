import { z } from "zod";
export declare const createOrderSchema: z.ZodObject<{
    customerName: z.ZodString;
    phoneNumber: z.ZodString;
    garments: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<{
            Shirt: "Shirt";
            Pants: "Pants";
            Saree: "Saree";
            Suit: "Suit";
            Jacket: "Jacket";
            Dress: "Dress";
            Kurta: "Kurta";
            Bedsheet: "Bedsheet";
            Blanket: "Blanket";
            Other: "Other";
        }>;
        quantity: z.ZodNumber;
        pricePerItem: z.ZodNumber;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const updateStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        [x: string]: string;
    }>;
    note: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const orderQuerySchema: z.ZodObject<{
    status: z.ZodOptional<z.ZodEnum<{
        [x: string]: string;
    }>>;
    customerName: z.ZodOptional<z.ZodString>;
    phoneNumber: z.ZodOptional<z.ZodString>;
    garmentType: z.ZodOptional<z.ZodString>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=order.schema.d.ts.map