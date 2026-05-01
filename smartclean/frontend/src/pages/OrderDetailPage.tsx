import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import { ordersApi } from "../api/orders.js";
import { StatusBadge } from "../components/StatusBadge.js";
import type { Order, OrderStatus } from "../types/index.js";

const NEXT_STATUS: Partial<Record<OrderStatus, OrderStatus>> = {
  RECEIVED: "PROCESSING",
  PROCESSING: "READY",
  READY: "DELIVERED",
};

const STATUS_LABEL: Record<OrderStatus, string> = {
  RECEIVED: "Mark as Processing",
  PROCESSING: "Mark as Ready",
  READY: "Mark as Delivered",
  DELIVERED: "Delivered",
};

export function OrderDetailPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) return;
    ordersApi
      .getById(orderId)
      .then(setOrder)
      .catch(() => setError("Order not found"))
      .finally(() => setLoading(false));
  }, [orderId]);

  async function handleStatusUpdate() {
    if (!order) return;
    const next = NEXT_STATUS[order.status];
    if (!next) return;

    setUpdating(true);
    try {
      const updated = await ordersApi.updateStatus(order.orderId, next);
      setOrder(updated);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        "Update failed";
      setError(msg);
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
      </div>
    );
  }

  if (error || !order) {
    return <div className="text-red-500 text-center py-16">{error || "Order not found"}</div>;
  }

  const nextStatus = NEXT_STATUS[order.status];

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
        <div>
          <h1 className="text-xl font-bold text-gray-900 font-mono">{order.orderId}</h1>
          <p className="text-sm text-gray-500">
            Created {new Date(order.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="ml-auto">
          <StatusBadge status={order.status} />
        </div>
      </div>

      {/* Customer Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-800 mb-3">Customer</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Name</p>
            <p className="font-medium text-gray-900">{order.customerName}</p>
          </div>
          <div>
            <p className="text-gray-500">Phone</p>
            <p className="font-medium text-gray-900">{order.phoneNumber}</p>
          </div>
          <div>
            <p className="text-gray-500">Est. Delivery</p>
            <p className="font-medium text-gray-900">
              {new Date(order.estimatedDeliveryDate).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Garments */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-800 mb-3">Garments</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-gray-100">
              <th className="pb-2">Type</th>
              <th className="pb-2">Qty</th>
              <th className="pb-2">Price/Item</th>
              <th className="pb-2 text-right">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {order.garments.map((g, i) => (
              <tr key={i}>
                <td className="py-2 font-medium text-gray-900">{g.type}</td>
                <td className="py-2 text-gray-600">{g.quantity}</td>
                <td className="py-2 text-gray-600">₹{g.pricePerItem}</td>
                <td className="py-2 text-right font-medium">
                  ₹{(g.quantity * g.pricePerItem).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-200">
              <td colSpan={3} className="pt-3 font-semibold text-gray-800">
                Total
              </td>
              <td className="pt-3 text-right font-bold text-gray-900 text-base">
                ₹{order.totalBill.toLocaleString()}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {/* Status History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-800 mb-4">Status History</h2>
        <div className="space-y-3">
          {order.statusHistory.map((entry, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5">
                <Clock size={14} className="text-gray-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={entry.status} />
                  <span className="text-xs text-gray-400">
                    {new Date(entry.changedAt).toLocaleString()}
                  </span>
                </div>
                {entry.note && (
                  <p className="text-xs text-gray-500 mt-0.5">{entry.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Button */}
      {nextStatus && (
        <button
          onClick={() => { void handleStatusUpdate(); }}
          disabled={updating}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {updating ? "Updating..." : STATUS_LABEL[order.status]}
        </button>
      )}
    </div>
  );
}
