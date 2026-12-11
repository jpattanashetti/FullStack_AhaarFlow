import { useCallback, useEffect, useState } from "react";
import { notificationAPI } from "../services/api";
import { BellChimeIcon } from "./FarmIcons";

function NotificationCenter() {
  const [notifications, setNotifications] = useState([]);
  const refresh = useCallback(async () => {
    try {
      const response = await notificationAPI.mine();
      setNotifications(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Unable to load notifications:", error);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => clearInterval(timer);
  }, [refresh]);

  async function markRead(id) {
    try {
      await notificationAPI.markRead(id);
      setNotifications(items => items.map(item => item._id === id ? { ...item, isRead: true } : item));
    } catch (error) {
      console.error("Unable to mark notification as read:", error);
    }
  }

  const unread = notifications.filter(item => !item.isRead).length;
  return <section className="notification-center" aria-label="Notifications">
    <header>
      <div className="notification-header-title">
        <span className="farm-icon-badge notification-bell-badge" aria-hidden="true"><BellChimeIcon size={20} /></span>
        <div><span className="notification-kicker">YOUR ACTIVITY</span><h2>Notifications</h2></div>
      </div>
      <span className="notification-unread">{unread} new</span>
    </header>
    {notifications.length ? <ul>{notifications.slice(0, 5).map(item => <li key={item._id} className={item.isRead ? "" : "is-unread"}>
      <span className="notification-dot" aria-hidden="true" />
      <div><p>{item.message}</p><time>{new Date(item.createdAt).toLocaleString()}</time></div>
      {!item.isRead && <button type="button" onClick={() => markRead(item._id)} aria-label="Mark notification as read">Mark read</button>}
    </li>)}</ul> : <p className="notification-empty">Donation and request updates will appear here.</p>}
  </section>;
}

export default NotificationCenter;
