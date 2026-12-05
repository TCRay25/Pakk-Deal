import {
  INITIAL_DEALS,
  INITIAL_DISPUTES,
  INITIAL_LEDGER,
  INITIAL_NOTIFICATIONS,
  INITIAL_SETTINGS,
  INITIAL_TRACKING_EVENTS,
  INITIAL_USERS,
  makeMockPhotoDataUrl,
  MockUserRecord,
} from "./mockData";

export const API = "";

export const getToken = () => (typeof window !== "undefined" ? localStorage.getItem("token") : null);

export type Deal = {
  id: number;
  code: string;
  deal_type: "product" | "rental" | "service";
  payment_mode?: "delivery_only" | "full_payment";
  cod_amount?: number;
  held_amount?: number;
  seller_id: number;
  buyer_phone: string;
  buyer_name: string;
  address: string;
  area: string;
  product: string;
  details: string;
  price: number;
  delivery_charge: number;
  total_amount: number;
  fee_amount: number;
  fee_percent?: number;
  seller_payout: number;
  deposit: number;
  return_policy: "buyer_pays" | "seller_pays" | "no_returns";
  return_charge: number;
  status:
    | "created"
    | "payment_pending"
    | "partially_funded"
    | "held"
    | "shipped"
    | "in_transit"
    | "delivered"
    | "buyer_confirmed"
    | "return_requested"
    | "return_shipped"
    | "return_received"
    | "disputed"
    | "released"
    | "refunded"
    | "cancelled";
  outcome: string;
  courier_name: string;
  tracking_id: string;
  courier_status: string;
  return_courier_name: string;
  return_tracking_id: string;
  return_courier_status: string;
  seller_confirmed: number;
  buyer_confirmed: number;
  risk_score: number;
  risk_reasons: string;
  buyer_trust: number;
  ship_by: string | null;
  confirm_by: string | null;
  payment_method?: string;
  payment_sender?: string;
  payment_trx_id?: string;
  payment_amount?: number;
  payment_status?: string;
  payment_submitted_at?: string;
  payment_rejection_reason?: string;
  payout_status?: string;
  payout_trx_id?: string;
  payout_at?: string;
  return_seller_trx_id?: string;
  return_seller_paid_at?: string;
  return_buyer_trx_id?: string;
  return_buyer_paid_at?: string;
  is_manual_courier?: number;
  courier_phone?: string;
  has_consignment_slip?: boolean;
  manual_audit_status?: string;
  detection_confidence?: number;
  tracking_source?: "api" | "webhook" | "manual";
  standardized_status?: string;
  raw_courier_status?: string;
  current_location?: string;
  estimated_delivery_at?: string | null;
  last_tracking_update?: string;
  poll_failure_count?: number;
  auto_release_at?: string | null;
  auto_release_paused?: number;
  has_unboxing_photo?: boolean;
  trusted_discount_percent?: number;
  trusted_discount_applied?: number;
  is_buyer_trusted?: number;
  trusted?: boolean;
  trusted_reasons?: string[];
  mismatch_status?: string;
  seller_response_deadline?: string | null;
  claim_reason?: string;
  decision_record?: any;
  created_at: string;
  updated_at: string;
  page_name?: string;
  seller_name?: string;
  seller_phone?: string;
};

export type TrackingEvent = {
  id: number;
  deal_id: number;
  tracking_id: string;
  courier: string;
  standardized_status: string;
  original_status: string;
  location: string;
  note: string;
  occurred_at: string;
  created_at: string;
};

export type TrackingData = {
  dealId: number;
  dealCode: string;
  product: string;
  courierName: string;
  courierCode: string;
  trackingId: string;
  hasApi: boolean;
  manualTrackingUrl?: string | null;
  isManualCourier: boolean;
  courierPhone?: string;
  detectionConfidence: number;
  trackingSource: "api" | "webhook" | "manual";
  standardizedStatus: string;
  rawCourierStatus: string;
  currentLocation: string;
  estimatedDeliveryAt?: string | null;
  lastTrackingUpdate: string;
  hasConsignmentSlip: boolean;
  manualAuditStatus?: string;
  events: TrackingEvent[];
};

export type DealDetailResponse = {
  deal: Deal;
  seller: {
    id: number;
    name: string;
    phone: string;
    page_name: string;
    page_url: string;
    seller_trust: number;
  };
  buyer: {
    phone: string;
    name: string;
    trust_score: number;
    delivered: number;
    refused: number;
    trusted?: boolean;
    reasons?: string[];
  };
  installments?: Array<{
    id: number;
    seq: number;
    amount: number;
    due_at: string;
    status: string;
    trx_id?: string;
    sender_phone?: string;
    payment_method?: string;
    submitted_at?: string;
    confirmed_at?: string;
  }>;
  evidence?: Array<{
    id: number;
    role: string;
    kind: string;
    mime: string;
    sha256: string;
    created_at: string;
  }>;
  events: Array<{
    id: number;
    kind: string;
    from_status?: string;
    to_status?: string;
    actor?: string;
    note: string;
    created_at: string;
  }>;
  ledger: Array<{
    id: number;
    transaction_type: string;
    amount: number;
    party_phone: string;
    notes: string;
    created_at: string;
  }>;
  dispute: {
    id: number;
    reason: string;
    category: string;
    evidence_text: string;
    ai_summary: string;
    ai_recommendation: string;
    status: string;
    created_at: string;
  } | null;
  tracking?: TrackingData | null;
  me: {
    is_seller: boolean;
    is_buyer: boolean;
    is_admin: boolean;
  };
  escrow_accounts?: {
    bkash: string;
    nagad: string;
    rocket: string;
    bankName: string;
    bankAccount: string;
    instructions: string;
  };
};

export type Dispute = {
  id: number;
  deal_id: number;
  raised_by_phone: string;
  reason: string;
  category: string;
  evidence_text: string;
  ai_summary: string;
  ai_recommendation: string;
  admin_notes: string;
  status: "open" | "upheld" | "rejected";
  created_at: string;
  has_photo: boolean;
  deal_code: string;
  product: string;
  total_amount: number;
  price: number;
  delivery_charge: number;
  buyer_phone: string;
  buyer_name: string;
  seller_id: number;
  seller_name: string;
  page_name: string;
  seller_phone: string;
};

export type LedgerItem = {
  id: number;
  deal_id: number | null;
  transaction_type: "hold" | "payout_seller" | "refund_buyer" | "platform_fee" | "return_deduction";
  amount: number;
  party_phone: string;
  balance_after: number;
  notes: string;
  created_at: string;
  deal_code?: string;
  deal_product?: string;
};

export type NotificationItem = {
  id: number;
  phone: string;
  title: string;
  message: string;
  deal_code: string;
  is_read: number;
  created_at: string;
};

export type AdminOverview = {
  held_amount: number;
  held_count: number;
  released_amount: number;
  released_count: number;
  refunded_amount: number;
  refunded_count: number;
  fee_earned: number;
  total_deals: number;
  open_disputes: number;
  total_users: number;
  pending_payments?: number;
  pending_payouts?: number;
  active_returns?: number;
  daily: Array<{
    day: string;
    deals: number;
    total_volume: number;
  }>;
};

export type SettingItem = {
  key: string;
  value: string;
  description: string;
};

// ---------------------------------------------------------------------------
// Static Frontend Mock Store (in-memory + localStorage persistence)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "pakkadeal_static_mock_v1";

type MockState = {
  users: MockUserRecord[];
  deals: Deal[];
  disputes: Dispute[];
  ledger: LedgerItem[];
  notifications: NotificationItem[];
  settings: SettingItem[];
  trackingEvents: Record<string, TrackingEvent[]>;
  dealEvents: Record<string, DealDetailResponse["events"]>;
  nextId: number;
};

function createInitialState(): MockState {
  const dealEvents: Record<string, DealDetailResponse["events"]> = {};
  for (const d of INITIAL_DEALS) {
    dealEvents[d.code] = [
      {
        id: d.id * 10 + 1,
        kind: "created",
        to_status: "created",
        actor: d.seller_name || "Seller",
        note: `Deal ${d.code} created for ${d.product}`,
        created_at: d.created_at,
      },
    ];
    if (d.status !== "created") {
      dealEvents[d.code].push({
        id: d.id * 10 + 2,
        kind: "status_change",
        from_status: "created",
        to_status: d.status,
        actor: "PakkaDeal Escrow",
        note: `Deal status updated to ${d.status}`,
        created_at: d.updated_at,
      });
    }
  }
  return {
    users: structuredClone(INITIAL_USERS),
    deals: structuredClone(INITIAL_DEALS),
    disputes: structuredClone(INITIAL_DISPUTES),
    ledger: structuredClone(INITIAL_LEDGER),
    notifications: structuredClone(INITIAL_NOTIFICATIONS),
    settings: structuredClone(INITIAL_SETTINGS),
    trackingEvents: structuredClone(INITIAL_TRACKING_EVENTS),
    dealEvents,
    nextId: 100,
  };
}

let memoryState: MockState | null = null;

function getState(): MockState {
  if (typeof window === "undefined") {
    if (!memoryState) memoryState = createInitialState();
    return memoryState;
  }
  if (!memoryState) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        memoryState = JSON.parse(raw) as MockState;
      }
    } catch {
      // ignore parse errors
    }
    if (!memoryState) {
      memoryState = createInitialState();
      saveState();
    }
  }
  return memoryState;
}

function saveState() {
  if (typeof window !== "undefined" && memoryState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
    } catch {
      // ignore storage quota errors
    }
  }
}

function getCurrentUser(): MockUserRecord | null {
  const token = getToken();
  if (!token) return null;
  const st = getState();
  if (token.startsWith("demo-token:")) {
    const phone = token.slice("demo-token:".length);
    return st.users.find((u) => u.phone === phone) || st.users[0];
  }
  return st.users[0];
}

function parseBody(body: unknown): Record<string, any> {
  if (!body) return {};
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    const obj: Record<string, any> = {};
    body.forEach((v, k) => {
      obj[k] = v;
    });
    return obj;
  }
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return {};
    }
  }
  if (typeof body === "object") return body as Record<string, any>;
  return {};
}

function getSettingsMap(st: MockState): Record<string, string> {
  const map: Record<string, string> = {};
  for (const s of st.settings) map[s.key] = s.value;
  return map;
}

function addNotification(st: MockState, phone: string, title: string, message: string, deal_code: string) {
  st.notifications.unshift({
    id: st.nextId++,
    phone,
    title,
    message,
    deal_code,
    is_read: 0,
    created_at: new Date().toISOString(),
  });
}

function addLedger(
  st: MockState,
  deal: Deal,
  transaction_type: LedgerItem["transaction_type"],
  amount: number,
  party_phone: string,
  notes: string
) {
  const lastBal = st.ledger.length > 0 ? st.ledger[0].balance_after : 0;
  const delta = transaction_type === "hold" ? amount : -amount;
  st.ledger.unshift({
    id: st.nextId++,
    deal_id: deal.id,
    transaction_type,
    amount,
    party_phone,
    balance_after: Math.max(0, lastBal + delta),
    notes,
    created_at: new Date().toISOString(),
    deal_code: deal.code,
    deal_product: deal.product,
  });
}

function addDealEvent(st: MockState, code: string, kind: string, note: string, from_status?: string, to_status?: string, actor?: string) {
  if (!st.dealEvents[code]) st.dealEvents[code] = [];
  st.dealEvents[code].push({
    id: st.nextId++,
    kind,
    from_status,
    to_status,
    actor: actor || "System",
    note,
    created_at: new Date().toISOString(),
  });
}

function buildDealDetail(st: MockState, deal: Deal, currentUser: MockUserRecord | null): DealDetailResponse {
  const seller = st.users.find((u) => u.id === deal.seller_id) || st.users[0];
  const buyerUser = st.users.find((u) => u.phone === deal.buyer_phone);
  const settings = getSettingsMap(st);
  const disputeObj = st.disputes.find((dp) => dp.deal_code === deal.code) || null;
  const events = st.dealEvents[deal.code] || [];
  const trackingEvents = st.trackingEvents[deal.code] || [];
  const ledger = st.ledger
    .filter((l) => l.deal_code === deal.code)
    .map((l) => ({
      id: l.id,
      transaction_type: l.transaction_type,
      amount: l.amount,
      party_phone: l.party_phone,
      notes: l.notes,
      created_at: l.created_at,
    }));

  const is_admin = Boolean(currentUser?.is_admin || currentUser?.role === "admin");
  const is_seller = Boolean(currentUser && (currentUser.id === deal.seller_id || currentUser.phone === seller.phone));
  const is_buyer = Boolean(currentUser && currentUser.phone === deal.buyer_phone);

  const tracking: TrackingData | null = deal.tracking_id
    ? {
        dealId: deal.id,
        dealCode: deal.code,
        product: deal.product,
        courierName: deal.courier_name || "Steadfast",
        courierCode: (deal.courier_name || "steadfast").toLowerCase(),
        trackingId: deal.tracking_id,
        hasApi: true,
        manualTrackingUrl: null,
        isManualCourier: Boolean(deal.is_manual_courier),
        courierPhone: deal.courier_phone,
        detectionConfidence: deal.detection_confidence ?? 0.98,
        trackingSource: deal.tracking_source || "api",
        standardizedStatus: deal.standardized_status || deal.courier_status || deal.status,
        rawCourierStatus: deal.raw_courier_status || deal.courier_status || deal.status,
        currentLocation: deal.current_location || "Dhaka Sorting Hub",
        estimatedDeliveryAt: deal.estimated_delivery_at || null,
        lastTrackingUpdate: deal.last_tracking_update || deal.updated_at,
        hasConsignmentSlip: Boolean(deal.has_consignment_slip),
        manualAuditStatus: deal.manual_audit_status,
        events: trackingEvents,
      }
    : null;

  return {
    deal,
    seller: {
      id: seller.id,
      name: seller.name,
      phone: seller.phone,
      page_name: seller.page_name || deal.page_name || "Verified Store",
      page_url: seller.page_url || "",
      seller_trust: seller.seller_trust,
    },
    buyer: {
      phone: deal.buyer_phone,
      name: deal.buyer_name || buyerUser?.name || "Buyer",
      trust_score: buyerUser?.buyer_trust ?? deal.buyer_trust ?? 85,
      delivered: 6,
      refused: 0,
      trusted: (buyerUser?.buyer_trust ?? 85) >= 85,
      reasons: ["Verified bKash account", "Consistent order completion"],
    },
    evidence: deal.has_unboxing_photo
      ? [
          {
            id: 1,
            role: "buyer",
            kind: "unboxing_photo",
            mime: "image/svg+xml",
            sha256: "demo-sha256-hash",
            created_at: deal.updated_at,
          },
        ]
      : [],
    events,
    ledger,
    dispute: disputeObj
      ? {
          id: disputeObj.id,
          reason: disputeObj.reason,
          category: disputeObj.category,
          evidence_text: disputeObj.evidence_text,
          ai_summary: disputeObj.ai_summary,
          ai_recommendation: disputeObj.ai_recommendation,
          status: disputeObj.status,
          created_at: disputeObj.created_at,
        }
      : null,
    tracking,
    me: {
      is_seller,
      is_buyer,
      is_admin,
    },
    escrow_accounts: {
      bkash: settings.escrow_bkash_merchant || "01711-000000",
      nagad: settings.escrow_nagad_merchant || "01911-000000",
      rocket: settings.escrow_rocket_merchant || "01811-000000",
      bankName: settings.escrow_bank_name || "City Bank Ltd",
      bankAccount: settings.escrow_bank_account || "150239482001",
      instructions: settings.escrow_payment_instructions || "",
    },
  };
}

export async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
  // Small async tick to behave like a normal async call in React effects
  await Promise.resolve();

  const method = (init?.method || "GET").toUpperCase();
  const body = parseBody(init?.body);
  const [pathname, queryStr] = path.split("?");
  const query = new URLSearchParams(queryStr || "");
  const st = getState();
  const currentUser = getCurrentUser();

  // ---- AUTH ----
  if (pathname === "/auth/me" && method === "GET") {
    if (!currentUser) throw new Error("Not authenticated");
    return {
      user: currentUser,
      is_admin: Boolean(currentUser.is_admin || currentUser.role === "admin"),
    } as T;
  }

  if ((pathname === "/auth/demo-login" || pathname === "/auth/verify" || pathname === "/auth/firebase-login") && method === "POST") {
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    let user = st.users.find(
      (u) => (phone && u.phone === phone) || (email && u.email?.toLowerCase() === email)
    );
    if (!user) {
      const assignedPhone = phone || body.bkash_number || `017${Math.floor(10000000 + Math.random() * 89999999)}`;
      user = {
        id: st.nextId++,
        phone: assignedPhone,
        email: email || `${assignedPhone}@demo.pakkadeal.com`,
        name: body.name || "Demo User",
        role: body.role || "seller",
        page_name: body.page_name || "",
        page_url: "",
        bkash_number: body.bkash_number || assignedPhone,
        bkash_type: body.bkash_type || "Personal",
        bkash_verified: 1,
        seller_trust: 85,
        buyer_trust: 85,
        suspended: 0,
        created_at: new Date().toISOString(),
      };
      st.users.push(user);
    } else if (body.bkash_number) {
      user.bkash_number = body.bkash_number;
      user.bkash_type = body.bkash_type || user.bkash_type || "Personal";
      if (body.page_name) user.page_name = body.page_name;
      if (body.name) user.name = body.name;
    }
    saveState();
    return {
      token: `demo-token:${user.phone}`,
      user,
      is_admin: Boolean(user.is_admin || user.role === "admin"),
      profile_complete: Boolean(user.bkash_number),
    } as T;
  }

  // ---- PUBLIC SETTINGS ----
  if (pathname === "/settings/public" && method === "GET") {
    return getSettingsMap(st) as T;
  }

  // ---- PROFILES ----
  if (pathname === "/profiles/me") {
    const user = currentUser || st.users[0];
    if (method === "GET") {
      const userDeals = st.deals.filter((d) => d.seller_id === user.id || d.buyer_phone === user.phone);
      const completed = userDeals.filter((d) => d.status === "released").length;
      const heldTotal = userDeals
        .filter((d) => ["held", "shipped", "in_transit", "delivered", "disputed"].includes(d.status))
        .reduce((acc, d) => acc + (d.held_amount || d.total_amount), 0);
      const releasedTotal = userDeals
        .filter((d) => d.status === "released" && d.seller_id === user.id)
        .reduce((acc, d) => acc + d.seller_payout, 0);
      const userLedger = st.ledger.filter((l) => l.party_phone === user.phone);

      return {
        user,
        stats: {
          total_deals: userDeals.length,
          completed_deals: completed,
          active_deals: userDeals.filter((d) => !["released", "refunded", "cancelled"].includes(d.status)).length,
          disputes: userDeals.filter((d) => d.status === "disputed").length,
        },
        wallet: {
          available_balance: releasedTotal,
          held_in_escrow: heldTotal,
          total_earned: releasedTotal,
          ledger: userLedger,
        },
      } as T;
    }
    if (method === "PATCH") {
      if (body.name !== undefined) user.name = body.name;
      if (body.page_name !== undefined) user.page_name = body.page_name;
      if (body.page_url !== undefined) user.page_url = body.page_url;
      if (body.bkash_number !== undefined) user.bkash_number = body.bkash_number;
      if (body.bkash_type !== undefined) user.bkash_type = body.bkash_type;
      saveState();
      return { user } as T;
    }
  }

  const sellerMatch = pathname.match(/^\/profiles\/seller\/(\d+)$/);
  if (sellerMatch && method === "GET") {
    const sid = Number(sellerMatch[1]);
    const seller = st.users.find((u) => u.id === sid) || st.users[0];
    const sDeals = st.deals.filter((d) => d.seller_id === seller.id);
    return {
      seller: {
        id: seller.id,
        name: seller.name,
        page_name: seller.page_name || "Verified Seller",
        page_url: seller.page_url || "",
        seller_trust: seller.seller_trust,
        created_at: seller.created_at,
      },
      stats: {
        completed: sDeals.filter((d) => d.status === "released").length,
        refused: 0,
        disputes: sDeals.filter((d) => d.status === "disputed").length,
        active_deals: sDeals.filter((d) => !["released", "refunded", "cancelled"].includes(d.status)).length,
      },
    } as T;
  }

  // ---- NOTIFICATIONS ----
  if (pathname === "/notifications" && method === "GET") {
    return st.notifications as T;
  }
  if (pathname === "/notifications/read-all" && method === "POST") {
    st.notifications.forEach((n) => (n.is_read = 1));
    saveState();
    return { ok: true } as T;
  }
  const notifReadMatch = pathname.match(/^\/notifications\/(\d+)\/read$/);
  if (notifReadMatch && method === "POST") {
    const nid = Number(notifReadMatch[1]);
    const n = st.notifications.find((item) => item.id === nid);
    if (n) n.is_read = 1;
    saveState();
    return { ok: true } as T;
  }

  // ---- SHIPMENTS DETECT ----
  if (pathname === "/shipments/detect" && method === "POST") {
    const tid = String(body.trackingId || "").toUpperCase();
    let courier = "Steadfast";
    if (tid.startsWith("PT") || tid.startsWith("PATH")) courier = "Pathao";
    else if (tid.startsWith("RDX") || tid.startsWith("RED")) courier = "RedX";
    else if (tid.startsWith("PF") || tid.startsWith("PAP")) courier = "Paperfly";
    else if (tid.startsWith("EC")) courier = "eCourier";
    return { courier, confidence: 0.96, hasApi: true } as T;
  }

  // ---- DEALS LIST & CREATE ----
  if (pathname === "/deals" && method === "GET") {
    const statusFilter = query.get("status");
    const search = (query.get("q") || "").toLowerCase();
    let list = [...st.deals];
    if (statusFilter && statusFilter !== "all") {
      list = list.filter((d) => d.status === statusFilter);
    }
    if (search) {
      list = list.filter(
        (d) =>
          d.code.toLowerCase().includes(search) ||
          d.product.toLowerCase().includes(search) ||
          d.buyer_name.toLowerCase().includes(search) ||
          d.buyer_phone.includes(search)
      );
    }
    return list as T;
  }

  if (pathname === "/deals" && method === "POST") {
    const seller = currentUser || st.users[0];
    const price = Number(body.price) || 0;
    const delivery_charge = Number(body.delivery_charge) || 0;
    const total_amount = price + delivery_charge;
    const settings = getSettingsMap(st);
    const feePct = Number(settings.platform_fee_percent) || 1;
    const feeMin = Number(settings.platform_fee_min) || 10;
    const fee_amount = Math.max(feeMin, Math.round((price * feePct) / 100));
    const seller_payout = Math.max(0, total_amount - fee_amount);

    // Pick a pre-generated static code PD-1009..PD-1025 so static export routes always resolve
    const usedCodes = new Set(st.deals.map((d) => d.code));
    let nextCode = "";
    for (let i = 1009; i <= 1025; i++) {
      const candidate = `PD-${i}`;
      if (!usedCodes.has(candidate)) {
        nextCode = candidate;
        break;
      }
    }
    if (!nextCode) {
      nextCode = `PD-${1009 + (st.deals.length % 17)}`;
    }

    const nowIso = new Date().toISOString();
    const newDeal: Deal = {
      id: st.nextId++,
      code: nextCode,
      deal_type: body.deal_type || "product",
      payment_mode: body.payment_mode || "full_payment",
      cod_amount: body.payment_mode === "delivery_only" ? price : 0,
      held_amount: 0,
      seller_id: seller.id,
      seller_name: seller.name,
      seller_phone: seller.phone,
      page_name: seller.page_name || "Verified Store",
      buyer_phone: String(body.buyer_phone || "01755667788"),
      buyer_name: String(body.buyer_name || "Demo Buyer"),
      address: String(body.address || "Dhaka"),
      area: String(body.area || "Dhaka"),
      product: String(body.product || "Demo Product"),
      details: String(body.details || ""),
      price,
      delivery_charge,
      total_amount,
      fee_amount,
      fee_percent: feePct,
      seller_payout,
      deposit: total_amount,
      return_policy: body.return_policy || "buyer_pays",
      return_charge: Number(body.return_charge) || delivery_charge,
      status: "created",
      outcome: "",
      courier_name: body.courier_name || "Steadfast",
      tracking_id: "",
      courier_status: "",
      return_courier_name: "",
      return_tracking_id: "",
      return_courier_status: "",
      seller_confirmed: 0,
      buyer_confirmed: 0,
      risk_score: 15,
      risk_reasons: "Standard deal created",
      buyer_trust: 88,
      ship_by: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
      confirm_by: null,
      created_at: nowIso,
      updated_at: nowIso,
    };

    st.deals.unshift(newDeal);
    addDealEvent(st, newDeal.code, "created", `Deal ${newDeal.code} created for ${newDeal.product}`, undefined, "created", seller.name);
    addNotification(st, newDeal.buyer_phone, `New Deal Link: ${newDeal.code}`, `${seller.name} created an escrow deal for ${newDeal.product}.`, newDeal.code);
    saveState();
    return { code: newDeal.code, deal: newDeal } as T;
  }

  // ---- DEAL DETAIL & ACTIONS ----
  const dealMatch = pathname.match(/^\/deals\/([^/]+)$/);
  if (dealMatch) {
    const code = decodeURIComponent(dealMatch[1]).toUpperCase();
    const dealIdx = st.deals.findIndex((d) => d.code.toUpperCase() === code);
    if (method === "GET") {
      const deal = dealIdx >= 0 ? st.deals[dealIdx] : st.deals[0];
      return buildDealDetail(st, deal, currentUser) as T;
    }
    if (method === "DELETE") {
      if (dealIdx >= 0) {
        st.deals.splice(dealIdx, 1);
        saveState();
      }
      return { ok: true } as T;
    }
  }

  const dealActionMatch = pathname.match(/^\/deals\/([^/]+)\/(.+)$/);
  if (dealActionMatch && method === "POST") {
    const code = decodeURIComponent(dealActionMatch[1]).toUpperCase();
    const action = dealActionMatch[2];
    const deal = st.deals.find((d) => d.code.toUpperCase() === code);
    if (!deal) throw new Error(`Deal ${code} not found`);

    const nowIso = new Date().toISOString();

    if (action === "payment-mode") {
      deal.payment_mode = body.payment_mode || "full_payment";
      deal.cod_amount = deal.payment_mode === "delivery_only" ? deal.price : 0;
      deal.updated_at = nowIso;
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "pay") {
      const prevStatus = deal.status;
      const amount = Number(body.amount) || deal.total_amount;
      deal.payment_method = body.payment_method || "bkash";
      deal.payment_sender = body.sender_phone || deal.buyer_phone;
      deal.payment_trx_id = body.trx_id || `BKS${Math.floor(100000 + Math.random() * 900000)}`;
      deal.payment_amount = amount;
      deal.payment_status = "verified";
      deal.payment_submitted_at = nowIso;
      deal.held_amount = amount;
      deal.status = "held";
      deal.updated_at = nowIso;
      addLedger(st, deal, "hold", amount, deal.payment_sender || deal.buyer_phone, `Mock bKash escrow payment (${deal.payment_trx_id}) for ${deal.code}`);
      addDealEvent(st, deal.code, "payment_verified", `Buyer paid ৳${amount} via ${deal.payment_method} (TrxID: ${deal.payment_trx_id}). Funds held in escrow.`, prevStatus, "held", deal.buyer_name);
      addNotification(st, deal.seller_phone || "01711223344", `Escrow Funded: ${deal.code}`, `৳${amount} deposited via bKash (${deal.payment_trx_id}). Ready to ship!`, deal.code);
      saveState();
      return { ok: true, deal, message: "Escrow payment confirmed (Demo)" } as T;
    }

    if (action === "ship") {
      const prevStatus = deal.status;
      deal.courier_name = body.courier_name || deal.courier_name || "Steadfast";
      deal.tracking_id = body.tracking_id || `SF-${Math.floor(10000000 + Math.random() * 89999999)}`;
      deal.courier_status = "shipped";
      deal.standardized_status = "picked_up";
      deal.raw_courier_status = "Consignment Picked Up";
      deal.current_location = "Origin Hub, Dhaka";
      deal.tracking_source = "api";
      deal.last_tracking_update = nowIso;
      deal.has_consignment_slip = true;
      deal.status = "shipped";
      deal.updated_at = nowIso;
      if (!st.trackingEvents[deal.code]) st.trackingEvents[deal.code] = [];
      st.trackingEvents[deal.code].push({
        id: st.nextId++,
        deal_id: deal.id,
        tracking_id: deal.tracking_id,
        courier: deal.courier_name,
        standardized_status: "picked_up",
        original_status: "Consignment Created & Picked Up",
        location: "Origin Hub, Dhaka",
        note: `Dispatched by seller via ${deal.courier_name}`,
        occurred_at: nowIso,
        created_at: nowIso,
      });
      addDealEvent(st, deal.code, "shipped", `Shipped via ${deal.courier_name} (${deal.tracking_id})`, prevStatus, "shipped", deal.seller_name);
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "simulate-courier") {
      const prevStatus = deal.status;
      const nextCourierStatus = body.status || "in_transit";
      deal.courier_status = nextCourierStatus;
      deal.standardized_status = nextCourierStatus;
      deal.raw_courier_status = nextCourierStatus === "delivered" ? "Delivered to Recipient" : "In Transit - Hub";
      deal.current_location = nextCourierStatus === "delivered" ? `${deal.area} Delivery Point` : "Central Sorting Hub, Dhaka";
      deal.last_tracking_update = nowIso;
      if (nextCourierStatus === "delivered") {
        deal.status = "delivered";
        deal.confirm_by = new Date(Date.now() + 72 * 3600 * 1000).toISOString();
        deal.auto_release_at = deal.confirm_by;
      } else if (nextCourierStatus === "in_transit") {
        deal.status = "in_transit";
      }
      deal.updated_at = nowIso;
      if (!st.trackingEvents[deal.code]) st.trackingEvents[deal.code] = [];
      st.trackingEvents[deal.code].push({
        id: st.nextId++,
        deal_id: deal.id,
        tracking_id: deal.tracking_id || "DEMO-TRK",
        courier: deal.courier_name || "Steadfast",
        standardized_status: nextCourierStatus,
        original_status: deal.raw_courier_status,
        location: deal.current_location,
        note: `Simulated courier webhook: ${nextCourierStatus}`,
        occurred_at: nowIso,
        created_at: nowIso,
      });
      addDealEvent(st, deal.code, "courier_update", `Courier reported status: ${nextCourierStatus}`, prevStatus, deal.status, deal.courier_name || "Courier");
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "confirm") {
      const prevStatus = deal.status;
      const isSeller = currentUser?.id === deal.seller_id;
      if (deal.deal_type === "rental" || deal.deal_type === "service") {
        if (isSeller) deal.seller_confirmed = 1;
        else deal.buyer_confirmed = 1;
        if (deal.seller_confirmed && deal.buyer_confirmed) {
          deal.status = "released";
          deal.outcome = "Dual handover confirmed — funds released";
          deal.held_amount = 0;
          addLedger(st, deal, "payout_seller", deal.seller_payout, deal.seller_phone || "01711223344", `Payout released for ${deal.code}`);
          addLedger(st, deal, "platform_fee", deal.fee_amount, "01700000000", `Platform fee for ${deal.code}`);
        }
      } else {
        deal.buyer_confirmed = 1;
        deal.status = "released";
        deal.outcome = "Buyer confirmed delivery — funds released to seller";
        deal.held_amount = 0;
        addLedger(st, deal, "payout_seller", deal.seller_payout, deal.seller_phone || "01711223344", `Payout released for ${deal.code}`);
        addLedger(st, deal, "platform_fee", deal.fee_amount, "01700000000", `Platform fee for ${deal.code}`);
      }
      deal.updated_at = nowIso;
      addDealEvent(st, deal.code, "confirmed", `Confirmation recorded. Status: ${deal.status}`, prevStatus, deal.status, currentUser?.name || "Party");
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "request-return") {
      const prevStatus = deal.status;
      deal.status = "return_requested";
      deal.claim_reason = body.reason || "Return requested by buyer";
      deal.updated_at = nowIso;
      addDealEvent(st, deal.code, "return_requested", `Return requested: ${deal.claim_reason}`, prevStatus, "return_requested", deal.buyer_name);
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "ship-return") {
      const prevStatus = deal.status;
      deal.return_courier_name = body.courier_name || "Steadfast";
      deal.return_tracking_id = body.tracking_id || `RET-${Math.floor(100000 + Math.random() * 899999)}`;
      deal.return_courier_status = "in_transit";
      deal.status = "return_shipped";
      deal.updated_at = nowIso;
      addDealEvent(st, deal.code, "return_shipped", `Return parcel shipped via ${deal.return_courier_name} (${deal.return_tracking_id})`, prevStatus, "return_shipped", deal.buyer_name);
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "confirm-return") {
      const prevStatus = deal.status;
      deal.status = "refunded";
      deal.outcome = "Return confirmed — buyer refunded";
      deal.held_amount = 0;
      deal.updated_at = nowIso;
      addLedger(st, deal, "refund_buyer", deal.price, deal.buyer_phone, `Refund issued after return for ${deal.code}`);
      addDealEvent(st, deal.code, "return_confirmed", "Seller confirmed return receipt. Refund issued.", prevStatus, "refunded", deal.seller_name);
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "dispute" || action === "claim-mismatch") {
      const prevStatus = deal.status;
      const reason = String(body.reason || body.claim_reason || "Dispute raised by buyer");
      deal.status = "disputed";
      deal.auto_release_paused = 1;
      deal.claim_reason = reason;
      if (action === "claim-mismatch") deal.mismatch_status = "buyer_claimed";
      deal.updated_at = nowIso;

      const existing = st.disputes.find((dp) => dp.deal_code === deal.code);
      if (!existing) {
        st.disputes.unshift({
          id: st.nextId++,
          deal_id: deal.id,
          raised_by_phone: currentUser?.phone || deal.buyer_phone,
          reason,
          category: String(body.category || "item_mismatch"),
          evidence_text: String(body.evidence_text || "Submitted via frontend dispute form"),
          ai_summary: "Static demo review: Evidence logged and queued for PakkaDeal Admin arbitration.",
          ai_recommendation: "Hold escrow funds until both buyer and seller evidence are reviewed.",
          admin_notes: "",
          status: "open",
          created_at: nowIso,
          has_photo: Boolean(body.photo),
          deal_code: deal.code,
          product: deal.product,
          total_amount: deal.total_amount,
          price: deal.price,
          delivery_charge: deal.delivery_charge,
          buyer_phone: deal.buyer_phone,
          buyer_name: deal.buyer_name,
          seller_id: deal.seller_id,
          seller_name: deal.seller_name || "Seller",
          page_name: deal.page_name || "Verified Store",
          seller_phone: deal.seller_phone || "01711223344",
        });
      }
      addDealEvent(st, deal.code, "disputed", `Dispute opened: ${reason}`, prevStatus, "disputed", currentUser?.name || deal.buyer_name);
      addNotification(st, "01700000000", `Dispute Opened: ${deal.code}`, reason, deal.code);
      saveState();
      return { ok: true, deal } as T;
    }

    if (action === "seller-mismatch-response") {
      deal.mismatch_status = "seller_responded";
      deal.updated_at = nowIso;
      addDealEvent(st, deal.code, "mismatch_response", "Seller submitted rebuttal evidence.", deal.status, deal.status, deal.seller_name);
      saveState();
      return { ok: true, deal } as T;
    }
  }

  // ---- DISPUTES ----
  if (pathname === "/disputes" && method === "GET") {
    return st.disputes as T;
  }

  const disputeDecideMatch = pathname.match(/^\/disputes\/(\d+)\/decide$/);
  if (disputeDecideMatch && method === "POST") {
    const did = Number(disputeDecideMatch[1]);
    const dp = st.disputes.find((d) => d.id === did);
    if (dp) {
      const decision = body.decision === "upheld" ? "upheld" : "rejected";
      dp.status = decision;
      dp.admin_notes = body.admin_notes || "";
      const deal = st.deals.find((d) => d.code === dp.deal_code);
      if (deal) {
        deal.status = decision === "upheld" ? "refunded" : "released";
        deal.outcome = decision === "upheld" ? "Dispute upheld — buyer refunded" : "Dispute rejected — seller paid";
        deal.held_amount = 0;
        deal.updated_at = new Date().toISOString();
      }
      saveState();
    }
    return { ok: true } as T;
  }

  // ---- ADMIN ENDPOINTS ----
  if (pathname === "/admin/overview" && method === "GET") {
    const heldDeals = st.deals.filter((d) => ["held", "shipped", "in_transit", "delivered", "disputed", "return_requested"].includes(d.status));
    const releasedDeals = st.deals.filter((d) => d.status === "released");
    const refundedDeals = st.deals.filter((d) => d.status === "refunded");
    const overview: AdminOverview = {
      held_amount: heldDeals.reduce((a, d) => a + (d.held_amount || d.total_amount), 0),
      held_count: heldDeals.length,
      released_amount: releasedDeals.reduce((a, d) => a + d.seller_payout, 0),
      released_count: releasedDeals.length,
      refunded_amount: refundedDeals.reduce((a, d) => a + d.total_amount, 0),
      refunded_count: refundedDeals.length,
      fee_earned: releasedDeals.reduce((a, d) => a + d.fee_amount, 0),
      total_deals: st.deals.length,
      open_disputes: st.disputes.filter((d) => d.status === "open").length,
      total_users: st.users.length,
      pending_payments: st.deals.filter((d) => d.status === "payment_pending").length,
      pending_payouts: st.deals.filter((d) => d.status === "released" && d.payout_status !== "paid").length,
      active_returns: st.deals.filter((d) => d.status === "return_requested" || d.status === "return_shipped").length,
      daily: [
        { day: "Mon", deals: 4, total_volume: 42500 },
        { day: "Tue", deals: 6, total_volume: 68200 },
        { day: "Wed", deals: 5, total_volume: 51900 },
        { day: "Thu", deals: 8, total_volume: 94300 },
        { day: "Fri", deals: 7, total_volume: 81400 },
      ],
    };
    return overview as T;
  }

  if (pathname === "/admin/deals" && method === "GET") {
    const status = query.get("status");
    const q = (query.get("q") || "").toLowerCase();
    let list = [...st.deals];
    if (status && status !== "all") list = list.filter((d) => d.status === status);
    if (q) {
      list = list.filter(
        (d) =>
          d.code.toLowerCase().includes(q) ||
          d.product.toLowerCase().includes(q) ||
          (d.seller_name || "").toLowerCase().includes(q) ||
          d.buyer_name.toLowerCase().includes(q)
      );
    }
    return list as T;
  }

  if (pathname === "/admin/disputes/mismatches" && method === "GET") {
    return st.deals
      .filter((d) => d.mismatch_status)
      .map((d) => ({
        ...d,
        evidence: [
          { id: 1, kind: "listing_photo", url: makeMockPhotoDataUrl("Seller Listing Photo", "#3b82f6") },
          { id: 2, kind: "unboxing_item", url: makeMockPhotoDataUrl("Buyer Unboxing Photo", "#ef4444") },
        ],
      })) as T;
  }

  if (pathname === "/admin/ledger" && method === "GET") {
    return st.ledger as T;
  }

  if (pathname === "/admin/notifications" && method === "GET") {
    return st.notifications as T;
  }

  if (pathname === "/admin/history" && method === "GET") {
    return st.deals.map((d) => ({
      id: d.id,
      deal_code: d.code,
      product: d.product,
      status: d.status,
      total_amount: d.total_amount,
      seller_name: d.seller_name || "Seller",
      buyer_name: d.buyer_name,
      created_at: d.created_at,
      updated_at: d.updated_at,
    })) as T;
  }

  if ((pathname === "/admin/payments" || pathname === "/admin/payments/pending") && method === "GET") {
    const status = query.get("status") || "pending";
    const q = (query.get("q") || "").trim().toLowerCase();
    let list = st.deals.filter((d) =>
      status === "all" ? Boolean(d.payment_trx_id) : d.status === "payment_pending" || d.payment_status === status
    );
    if (q) {
      list = list.filter(
        (d) =>
          (d.payment_trx_id || "").toLowerCase().includes(q) ||
          d.code.toLowerCase().includes(q) ||
          d.buyer_phone.toLowerCase().includes(q) ||
          (d.payment_sender || "").toLowerCase().includes(q)
      );
    }
    return list.map((d) => {
      const payAmt = d.payment_amount || d.total_amount;
      return {
        id: d.id,
        code: d.code,
        product: d.product,
        status: d.status,
        deal_type: d.deal_type,
        total_amount: d.total_amount,
        buyer_name: d.buyer_name,
        buyer_phone: d.buyer_phone,
        seller_name: d.seller_name || "Seller",
        seller_phone: d.seller_phone || "",
        payment_method: d.payment_method || "bkash",
        payment_sender: d.payment_sender || d.buyer_phone,
        payment_sender_phone: d.payment_sender || d.buyer_phone,
        payment_trx_id: d.payment_trx_id || "DEMO-TRX",
        payment_amount: payAmt,
        payment_status: d.payment_status || "pending",
        payment_submitted_at: d.payment_submitted_at || d.updated_at,
        amount_mismatch: payAmt > 0 && payAmt !== d.total_amount,
        created_at: d.created_at,
      };
    }) as T;
  }

  if (pathname === "/admin/payouts/pending" && method === "GET") {
    return st.deals
      .filter((d) => d.status === "released" && d.payout_status !== "paid")
      .map((d) => ({
        id: d.id,
        code: d.code,
        product: d.product,
        seller_name: d.seller_name || "Seller",
        seller_phone: d.seller_phone || "01711223344",
        bkash_number: d.seller_phone || "01711223344",
        seller_payout: d.seller_payout,
        fee_amount: d.fee_amount,
        updated_at: d.updated_at,
      })) as T;
  }

  if (pathname === "/admin/returns" && method === "GET") {
    return st.deals
      .filter((d) => ["return_requested", "return_shipped", "return_received"].includes(d.status))
      .map((d) => ({
        id: d.id,
        code: d.code,
        product: d.product,
        status: d.status,
        total_amount: d.total_amount,
        delivery_charge: d.delivery_charge,
        return_policy: d.return_policy,
        buyer_name: d.buyer_name,
        buyer_phone: d.buyer_phone,
        seller_name: d.seller_name || "Seller",
        seller_phone: d.seller_phone || "01711223344",
      })) as T;
  }

  if (pathname === "/admin/settings") {
    if (method === "GET") return st.settings as T;
    if (method === "PATCH") {
      for (const [k, v] of Object.entries(body)) {
        const item = st.settings.find((s) => s.key === k);
        if (item) item.value = String(v);
      }
      saveState();
      return { ok: true, settings: st.settings } as T;
    }
  }

  if (pathname === "/admin/users" && method === "GET") {
    return st.users.map((u) => ({
      ...u,
      deals_count: st.deals.filter((d) => d.seller_id === u.id || d.buyer_phone === u.phone).length,
    })) as T;
  }

  if (pathname === "/admin/seed-mock-deals" && method === "POST") {
    memoryState = createInitialState();
    saveState();
    return { ok: true, count: memoryState.deals.length } as T;
  }

  // Admin POST actions by deal/payment/user ID or code
  const adminDealAction = pathname.match(/^\/admin\/deals\/([^/]+)\/(.+)$/);
  if (adminDealAction && method === "POST") {
    const code = decodeURIComponent(adminDealAction[1]).toUpperCase();
    const act = adminDealAction[2];
    const deal = st.deals.find((d) => d.code.toUpperCase() === code);
    if (deal) {
      if (act === "force-release") {
        deal.status = "released";
        deal.outcome = "Admin force-released funds to seller";
        deal.held_amount = 0;
      } else if (act === "force-refund") {
        deal.status = "refunded";
        deal.outcome = "Admin force-refunded funds to buyer";
        deal.held_amount = 0;
      } else if (act === "split-resolution") {
        deal.status = "released";
        deal.outcome = `Admin split resolution: ${body.admin_notes || "50/50"}`;
        deal.held_amount = 0;
      } else if (act === "audit-courier") {
        deal.manual_audit_status = body.status || "verified";
      } else if (act === "resolve-mismatch") {
        deal.mismatch_status = "resolved";
        deal.status = body.outcome === "refund" ? "refunded" : "released";
        deal.held_amount = 0;
      }
      deal.updated_at = new Date().toISOString();
      saveState();
    }
    return { ok: true } as T;
  }

  const adminPayAction = pathname.match(/^\/admin\/payments\/(\d+)\/(confirm|reject)$/);
  if (adminPayAction && method === "POST") {
    const id = Number(adminPayAction[1]);
    const act = adminPayAction[2];
    const deal = st.deals.find((d) => d.id === id);
    if (deal) {
      if (act === "confirm") {
        deal.payment_status = "verified";
        deal.status = "held";
        deal.held_amount = deal.total_amount;
      } else {
        deal.payment_status = "rejected";
        deal.payment_rejection_reason = body.reason || "Invalid TrxID";
        deal.status = "created";
      }
      deal.updated_at = new Date().toISOString();
      saveState();
    }
    return { ok: true } as T;
  }

  const adminPayoutAction = pathname.match(/^\/admin\/payouts\/(\d+)\/pay$/);
  if (adminPayoutAction && method === "POST") {
    const id = Number(adminPayoutAction[1]);
    const deal = st.deals.find((d) => d.id === id);
    if (deal) {
      deal.payout_status = "paid";
      deal.payout_trx_id = body.payout_trx_id || `PAY-${Math.floor(10000 + Math.random() * 89999)}`;
      deal.payout_at = new Date().toISOString();
      saveState();
    }
    return { ok: true } as T;
  }

  const adminUserAction = pathname.match(/^\/admin\/users\/(\d+)\/(suspend|verify-bkash)$/);
  if (adminUserAction && method === "POST") {
    const uid = Number(adminUserAction[1]);
    const act = adminUserAction[2];
    const user = st.users.find((u) => u.id === uid);
    if (user) {
      if (act === "suspend") user.suspended = user.suspended ? 0 : 1;
      if (act === "verify-bkash") user.bkash_verified = 1;
      saveState();
    }
    return { ok: true } as T;
  }

  // Fallback for any other route
  return { ok: true } as T;
}

export const post = <T = any>(path: string, body?: unknown): Promise<T> =>
  api<T>(path, {
    method: "POST",
    body: body === undefined ? undefined : body instanceof FormData ? body : JSON.stringify(body),
  });

export const patch = <T = any>(path: string, body?: unknown): Promise<T> =>
  api<T>(path, {
    method: "PATCH",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
