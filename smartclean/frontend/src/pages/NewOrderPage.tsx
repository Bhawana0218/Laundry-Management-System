import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2, ArrowLeft } from "lucide-react";
import { ordersApi } from "../api/orders.js";

const GARMENT_TYPES = [
  "Shirt", "Pants", "Saree", "Suit", "Jacket",
  "Dress", "Kurta", "Bedsheet", "Blanket", "Other",
];

interface GarmentRow {
  type: string;
  quantity: number;
  pricePerItem: number;
}

const emptyGarment = (): GarmentRow => ({ type: "Shirt", quantity: 1, pricePerItem: 0 });

export function NewOrderPage() {
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [garments, setGarments] = useState<GarmentRow[]>([emptyGarment()]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const totalBill = garments.reduce((sum, g) => sum + g.quantity * g.pricePerItem, 0);

  function updateGarment(index: number, field: keyof GarmentRow, value: string | number) {
    setGarments((prev) =>
      prev.map((g, i) => (i === index ? { ...g, [field]: value } : g))
    );
  }

  function removeGarment(index: number) {
    setGarments((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const order = await ordersApi.create({ customerName, phoneNumber, garments });
      navigate(`/orders/${order.orderId}`);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        "Failed to create order";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/orders")}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Go back"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">New Order</h1>
      </div>

      <form onSubmit={(e) => { void handleSubmit(e); }} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Customer Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <h2 className="font-semibold text-gray-800">Customer Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer Name *
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. Rahul Sharma"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g. 9876543210"
                required
              />
            </div>
          </div>
        </div>

        {/* Garments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Garments</h2>
            <button
              type="button"
              onClick={() => setGarments((prev) => [...prev, emptyGarment()])}
              className="flex items-center gap-1 text-blue-600 text-sm hover:text-blue-700"
            >
              <Plus size={14} /> Add Item
            </button>
          </div>

          <div className="space-y-3">
            {garments.map((g, i) => (
              <div key={i} className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-5">
                  <select
                    value={g.type}
                    onChange={(e) => updateGarment(i, "type", e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {GARMENT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="col-span-3">
                  <input
                    type="number"
                    min={1}
                    value={g.quantity}
                    onChange={(e) => updateGarment(i, "quantity", parseInt(e.target.value) || 1)}
                    className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Qty"
                  />
                </div>
                <div className="col-span-3">
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={g.pricePerItem}
                    onChange={(e) => updateGarment(i, "pricePerItem", parseFloat(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="₹ Price"
                  />
                </div>
                <div className="col-span-1 flex justify-center">
                  <button
                    type="button"
                    onClick={() => removeGarment(i)}
                    disabled={garments.length === 1}
                    className="text-red-400 hover:text-red-600 disabled:opacity-30"
                    aria-label="Remove garment"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-3 flex justify-between items-center">
            <span className="text-sm text-gray-500">Estimated Total</span>
            <span className="text-lg font-bold text-gray-900">₹{totalBill.toLocaleString()}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {loading ? "Creating Order..." : "Create Order"}
        </button>
      </form>
    </div>
  );
}
