"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bell, Check, Trash2 } from "lucide-react"
import { useState } from "react"

const sampleNotifications = [
  {
    id: 1,
    type: "leave_approval",
    title: "Leave Request Approved",
    message: "Alice Johnson's leave request has been approved",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "new_hire",
    title: "New Employee Added",
    message: "Sarah Wilson has been added to the system",
    timestamp: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "payroll",
    title: "Payroll Generated",
    message: "January 2024 payroll has been generated",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: 4,
    type: "attendance",
    title: "Attendance Alert",
    message: "Bob Smith marked absent today",
    timestamp: "2 days ago",
    read: true,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications)

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Notifications</h1>
        <p className="text-muted-foreground mt-2">
          {unreadCount > 0
            ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
            : "All notifications read"}
        </p>
      </div>

      <div className="space-y-3 max-w-2xl">
        {notifications.length === 0 ? (
          <Card className="bg-card">
            <CardContent className="pt-12 pb-12 flex flex-col items-center justify-center">
              <Bell className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground">No notifications</p>
            </CardContent>
          </Card>
        ) : (
          notifications.map((notif) => (
            <Card key={notif.id} className={`bg-card ${!notif.read ? "border-primary" : ""}`}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      {!notif.read && <div className="w-2 h-2 rounded-full bg-primary" />}
                      <h4 className="font-semibold text-foreground">{notif.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{notif.timestamp}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    {!notif.read && (
                      <Button variant="ghost" size="sm" onClick={() => markAsRead(notif.id)} title="Mark as read">
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteNotification(notif.id)}
                      title="Delete"
                      className="text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
