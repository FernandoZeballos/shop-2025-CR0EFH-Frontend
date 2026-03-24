"use client";

import { useEffect, useState } from "react";
import { AdminTitle } from "@/admin/components/AdminTitle";
import {
  Bell,
  ShoppingCart,
  Users,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  getNotificationsAction,
  type Notification,
} from "@/admin/actions/get-notifications.action";

const TYPE_CONFIG: Record<string, { icon: React.ElementType; color: string }> = {
  info: { icon: ShoppingCart, color: "bg-purple-100 text-purple-600" },
  alert: { icon: AlertTriangle, color: "bg-red-100 text-red-600" },
  success: { icon: Users, color: "bg-green-100 text-green-600" },
  warning: { icon: AlertTriangle, color: "bg-yellow-100 text-yellow-600" },
};

function timeAgo(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  
  const diffInMins = Math.floor(diffInMs / (1000 * 60));
  if (diffInMins < 60) return `Hace ${diffInMins} min`;
  
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  if (diffInHours < 24) return `Hace ${diffInHours} horas`;
  
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  if (diffInDays === 1) return `Ayer`;
  return `Hace ${diffInDays} días`;
}

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    const data = await getNotificationsAction();
    setNotifications(data);
    setLoading(false);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filteredNotifications =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  if (loading) {
    return (
      <>
        <AdminTitle
          title="Notificaciones"
          subtitle="Centro de notificaciones y alertas del sistema"
        />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
        </div>
      </>
    );
  }

  return (
    <>
      <AdminTitle
        title="Notificaciones"
        subtitle="Centro de notificaciones y alertas del sistema"
      />

      {/* Filter + Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              filter === "all"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200",
            )}
          >
            Todas ({notifications.length})
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all",
              filter === "unread"
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200",
            )}
          >
            Sin leer ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            Marcar todas como leídas
          </button>
        )}
      </div>

      {/* Notification List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">
              No hay notificaciones
            </h3>
            <p className="text-gray-500">
              {filter === "unread"
                ? "¡Todas las notificaciones están leídas!"
                : "No hay notificaciones en este momento."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => {
              const config = TYPE_CONFIG[notification.type] || TYPE_CONFIG.info;
              const Icon = config.icon;

              return (
                <div
                  key={notification.id}
                  onClick={() => markAsRead(notification.id)}
                  className={cn(
                    "p-5 flex items-start space-x-4 cursor-pointer transition-colors",
                    !notification.read
                      ? "bg-blue-50/50 hover:bg-blue-50"
                      : "hover:bg-gray-50",
                  )}
                >
                  <div className={`p-2.5 rounded-lg ${config.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p
                        className={cn(
                          "text-sm",
                          !notification.read
                            ? "font-semibold text-gray-900"
                            : "font-medium text-gray-700",
                        )}
                      >
                        {notification.title}
                      </p>
                      <span className="text-xs text-gray-400 ml-4 whitespace-nowrap">
                        {timeAgo(notification.time)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {notification.description}
                    </p>
                  </div>

                  {!notification.read && (
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mt-2 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
