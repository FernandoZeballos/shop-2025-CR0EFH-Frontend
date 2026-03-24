"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { Bell, AlertTriangle, Info, CheckCircle, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: 'stock' | 'order' | 'info';
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export const NotificationBell = () => {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const socket: Socket = io(`${process.env.NEXT_PUBLIC_API_URL}/notifications`, {
      extraHeaders: {
        authentication: token
      }
    });

    socket.on("new-notification", (notification: Notification) => {
      setNotifications(prev => [notification, ...prev]);
      setUnreadCount(prev => prev + 1);
      
      // Feedback sonoro opcional o visual
      toast(notification.title, {
        description: notification.description,
        icon: getIcon(notification.type),
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const markAllAsRead = () => {
    setUnreadCount(0);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getIcon = (type: string) => {
    if (type === 'stock') return <AlertTriangle className="w-4 h-4 text-orange-500" />;
    if (type === 'order') return <Package className="w-4 h-4 text-blue-500" />;
    return <Info className="w-4 h-4 text-slate-500" />;
  };

  return (
    <DropdownMenu onOpenChange={(open) => open && markAllAsRead()}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative rounded-full hover:bg-slate-100">
          <Bell className="w-5 h-5 text-slate-600" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 border-2 border-white animate-pulse">
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-80 rounded-2xl p-2 shadow-2xl border-slate-100">
        <div className="px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-black uppercase tracking-tight text-slate-900">Notificaciones</span>
          {unreadCount > 0 && (
            <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">NUEVAS</span>
          )}
        </div>
        
        <DropdownMenuSeparator className="bg-slate-50" />
        
        <div className="max-h-96 overflow-y-auto custom-scrollbar">
          {notifications.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <CheckCircle className="w-8 h-8 text-slate-200 mx-auto" />
              <p className="text-xs text-slate-400 font-medium">Todo al día por aquí</p>
            </div>
          ) : (
            notifications.map((n) => (
              <DropdownMenuItem 
                key={n.id} 
                onClick={() => {
                  if (n.type === 'order') router.push('/admin/orders');
                  if (n.type === 'stock') router.push('/admin/products');
                }}
                className="flex flex-col items-start gap-1 p-4 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors focus:bg-slate-50 group"
              >
                <div className="flex items-center gap-2 w-full">
                  {getIcon(n.type)}
                  <span className="text-xs font-bold text-slate-900 flex-1">{n.title}</span>
                  <ArrowRight className="w-3 h-3 text-transparent group-hover:text-primary transition-all -translate-x-2 group-hover:translate-x-0" />
                </div>
                <p className="text-xs text-slate-500 leading-relaxed pl-6">{n.description}</p>
              </DropdownMenuItem>
            ))
          )}
        </div>
        
        <DropdownMenuSeparator className="bg-slate-50" />
        
        <div className="p-2">
          <Button variant="ghost" className="w-full text-xs font-bold text-slate-400 hover:text-slate-600 rounded-lg h-8">
            VER TODAS
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
