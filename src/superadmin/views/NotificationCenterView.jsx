import React, { useState, useEffect, useMemo } from 'react';
import {
  Bell,
  CheckCheck,
  KeyRound,
  UserPlus,
  ShoppingCart,
  AlertTriangle,
  MessageSquare,
  RefreshCw,
  Check
} from 'lucide-react';
import { PageHeader, FilterBar, StatusBadge, StateNotice } from '../components/DesignSystem.jsx';

export default function NotificationCenterView({
  saasNotifications = [],
  saasUnreadCount = 0,
  passwordResetRequests = [],
  onResolvePasswordReset,
  onMarkSaasNotificationRead,
  onMarkAllSaasRead,
  onRefreshSaas,
  onOpenSaaSSupportModule
}) {
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [readLocalIds, setReadLocalIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dn_sa_read_notif_ids') || '[]');
    } catch {
      return [];
    }
  });
  const [resetInputs, setResetInputs] = useState({});
  const [supportTickets, setSupportTickets] = useState([]);
  const [loadingTickets, setLoadingTickets] = useState(false);

  const loadTickets = async () => {
    setLoadingTickets(true);
    try {
      const tok = localStorage.getItem('dn_nova_auth_token') || '';
      const r = await fetch('/api/nova-saas.php?action=sa_support_list', {
        headers: tok ? { Authorization: `Bearer ${tok}` } : {},
        credentials: 'include'
      });
      const d = await r.json();
      if (d?.ok && Array.isArray(d.tickets)) setSupportTickets(d.tickets);
    } catch {}
    setLoadingTickets(false);
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const markLocalRead = (id) => {
    const next = Array.from(new Set([...readLocalIds, id]));
    setReadLocalIds(next);
    try {
      localStorage.setItem('dn_sa_read_notif_ids', JSON.stringify(next));
    } catch {}
  };

  const consolidatedItems = useMemo(() => {
    const items = [];

    // 1. Commercial AI SaaS Notifications
    (saasNotifications || []).forEach((n) => {
      const ev = String(n.event_type || '').toLowerCase();
      let cat = 'SYSTEM';
      if (ev.includes('reg') || ev.includes('trial') || ev.includes('customer')) cat = 'REGISTRATIONS';
      else if (ev.includes('purchase') || ev.includes('payment') || ev.includes('manual') || ev.includes('verify')) cat = 'PURCHASES';
      else if (ev.includes('sub') || ev.includes('expire') || ev.includes('renew') || ev.includes('cancel')) cat = 'SUBSCRIPTIONS';

      items.push({
        id: n.id,
        source: 'saas',
        category: cat,
        title: n.title || n.event_type || 'Platform Notification',
        message: n.message || '',
        timestamp: n.created_at || new Date().toISOString(),
        unread: !n.is_read,
        raw: n
      });
    });

    // 2. POS / HMS Password Reset Alerts
    (passwordResetRequests || []).forEach((r) => {
      items.push({
        id: `reset_${r.id}`,
        source: 'pos_reset',
        category: 'SYSTEM',
        title: `Account Recovery: @${r.username || r.subdomain || 'User'}`,
        message: `${r.tenantName || r.subdomain || 'Tenant'} requested a password reset (${r.status || 'PENDING'}).`,
        timestamp: r.createdAt || new Date().toISOString(),
        unread: r.status === 'PENDING' && !readLocalIds.includes(`reset_${r.id}`),
        raw: r
      });
    });

    // 3. Support Tickets
    (supportTickets || []).forEach((t) => {
      items.push({
        id: `ticket_${t.id}`,
        source: 'ticket',
        category: 'SUPPORT',
        title: `Support Ticket: ${t.subject}`,
        message: `${t.org_name || t.organization_id} (${t.priority || 'normal'}) — ${t.message || ''}`,
        timestamp: t.created_at || new Date().toISOString(),
        unread: String(t.status || '').toLowerCase() === 'open' && !readLocalIds.includes(`ticket_${t.id}`),
        raw: t
      });
    });

    return items.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [saasNotifications, passwordResetRequests, supportTickets, readLocalIds]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return consolidatedItems.filter((item) => {
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (q && !`${item.title} ${item.message}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [consolidatedItems, categoryFilter, search]);

  const totalUnread = consolidatedItems.filter((i) => i.unread).length;

  const CATEGORIES = [
    { id: 'ALL', label: 'All Alerts' },
    { id: 'REGISTRATIONS', label: 'Registrations' },
    { id: 'PURCHASES', label: 'Purchases & Payments' },
    { id: 'SUBSCRIPTIONS', label: 'Subscriptions' },
    { id: 'SUPPORT', label: 'Support Tickets' },
    { id: 'SYSTEM', label: 'System & Resets' }
  ];

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'REGISTRATIONS': return UserPlus;
      case 'PURCHASES': return ShoppingCart;
      case 'SUPPORT': return MessageSquare;
      case 'SUBSCRIPTIONS': return Bell;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        category="Platform Management"
        title="Support & Notification Center"
        subtitle="Consolidated registrations, payment claims, subscription alerts, recovery requests and support tickets."
        badge={<StatusBadge tone={totalUnread > 0 ? 'rose' : 'emerald'}>{totalUnread} Unread</StatusBadge>}
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                if (onRefreshSaas) onRefreshSaas();
                loadTickets();
              }}
              className="px-3 py-2 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingTickets ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (onMarkAllSaasRead) onMarkAllSaasRead();
                const allLocal = consolidatedItems.filter((i) => i.source !== 'saas').map((i) => i.id);
                setReadLocalIds(allLocal);
                try { localStorage.setItem('dn_sa_read_notif_ids', JSON.stringify(allLocal)); } catch {}
              }}
              className="px-3.5 py-2 rounded-lg text-xs font-semibold dn-ent-btn-primary cursor-pointer inline-flex items-center gap-1.5"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark All Read</span>
            </button>
          </>
        }
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search alerts, stores, or ticket subjects..."
        filters={
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((c) => {
              const cnt = c.id === 'ALL' ? consolidatedItems.length : consolidatedItems.filter((i) => i.category === c.id).length;
              const active = categoryFilter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategoryFilter(c.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${
                    active
                      ? 'bg-[#5145E5] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {c.label} ({cnt})
                </button>
              );
            })}
          </div>
        }
      />

      {/* Consolidated Feed */}
      <div className="space-y-2.5">
        {filtered.length === 0 ? (
          <StateNotice
            kind="empty"
            title="No notifications in this category"
            description="When new registrations, payment claims, or alerts arrive, they appear here cleanly."
          />
        ) : (
          filtered.map((item) => {
            const Ic = getCategoryIcon(item.category);
            return (
              <div
                key={item.id}
                className={`dn-ent-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  item.unread ? 'border-l-4 border-l-[#5145E5]' : ''
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                    <Ic className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</span>
                      <StatusBadge tone={item.unread ? 'indigo' : 'neutral'}>{item.category}</StatusBadge>
                      {item.unread && <span className="w-2 h-2 rounded-full bg-[#5145E5]" />}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{item.message}</p>
                    <div className="text-[11px] text-slate-400 font-mono mt-1">
                      {String(item.timestamp || '').slice(0, 19).replace('T', ' ')}
                    </div>
                  </div>
                </div>

                {/* Contextual Inline Actions */}
                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {item.source === 'pos_reset' && item.raw?.status === 'PENDING' && onResolvePasswordReset && (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        placeholder="New password"
                        value={resetInputs[item.raw.id] || ''}
                        onChange={(e) => setResetInputs((p) => ({ ...p, [item.raw.id]: e.target.value }))}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs w-32 bg-white dark:bg-slate-900"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const pw = (resetInputs[item.raw.id] || '123456').trim();
                          onResolvePasswordReset(item.raw.id, { action: 'APPROVE', newPassword: pw });
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer inline-flex items-center gap-1"
                      >
                        <KeyRound className="w-3 h-3" />
                        <span>Approve Reset</span>
                      </button>
                    </div>
                  )}

                  {item.source === 'ticket' && onOpenSaaSSupportModule && (
                    <button
                      type="button"
                      onClick={onOpenSaaSSupportModule}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold dn-ent-btn-secondary cursor-pointer"
                    >
                      Manage Ticket
                    </button>
                  )}

                  {item.unread && (
                    <button
                      type="button"
                      onClick={() => {
                        if (item.source === 'saas' && onMarkSaasNotificationRead) {
                          onMarkSaasNotificationRead(item.raw.id);
                        } else {
                          markLocalRead(item.id);
                        }
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium dn-ent-btn-secondary cursor-pointer inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Mark Read</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
