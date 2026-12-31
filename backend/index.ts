import { router, json, error, db, email, isEmailError, secrets, storage } from '@appdeploy/sdk';

const APP_URL = 'https://grazy3d-shop-hdnqgb.v2.appdeploy.ai';
const clean = (v: unknown, n: number) => typeof v === 'string' ? v.trim().slice(0, n) : '';
const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const productPrices: Record<string, { name: string; price: number }> = {
  "p16": {
    "name": "Fidget Cube 3",
    "price": 5.9
  },
  "p18": {
    "name": "Gyro Fidget Spinner",
    "price": 4.9
  },
  "f01": {
    "name": "Infinity Cube – Snap-Fit",
    "price": 6.9
  },
  "f02": {
    "name": "Infinity Cube – Multicolor",
    "price": 5.9
  },
  "f03": {
    "name": "Ultimate Folding Infinity Cube",
    "price": 4.9
  },
  "f04": {
    "name": "Mini Pocket Infinity Cube",
    "price": 6.9
  },
  "f05": {
    "name": "Print-in-Place Fidget Cube",
    "price": 5.9
  },
  "f06": {
    "name": "Rounded Infinity Cube",
    "price": 4.9
  },
  "f07": {
    "name": "Flexible-Hinge Infinity Cube",
    "price": 6.9
  },
  "f08": {
    "name": "MegaClicker 9000",
    "price": 5.9
  },
  "f09": {
    "name": "Compliant Clicker Keychain",
    "price": 4.9
  },
  "f10": {
    "name": "Triple Rail Slider",
    "price": 6.9
  },
  "f11": {
    "name": "Ultimate Multi-Action Fidget Cube",
    "price": 5.9
  },
  "f12": {
    "name": "Textured Infinity Cube",
    "price": 4.9
  },
  "f13": {
    "name": "Mini Pocket Cube 7g",
    "price": 6.9
  },
  "f14": {
    "name": "Silent Fidget Cube – 6 Functions",
    "price": 5.9
  },
  "f15": {
    "name": "Itty Bitty Slider Clicker",
    "price": 4.9
  },
  "f16": {
    "name": "Magnetic Fidget Switch",
    "price": 6.9
  },
  "f17": {
    "name": "Bistable Snap Clicker",
    "price": 5.9
  },
  "f18": {
    "name": "Bike Chain Gear Fidget",
    "price": 4.9
  },
  "f19": {
    "name": "Ball-Bearing Gear Spinner",
    "price": 6.9
  },
  "f20": {
    "name": "Tri-Orbit Planetary Spinner",
    "price": 5.9
  },
  "f21": {
    "name": "Helical Gear Spinner",
    "price": 4.9
  },
  "f22": {
    "name": "Meshing Finger Gear Rings",
    "price": 6.9
  },
  "f23": {
    "name": "Articulated Fidget Chain",
    "price": 5.9
  },
  "f24": {
    "name": "Round Marble Maze",
    "price": 4.9
  },
  "f25": {
    "name": "3×3 Fidget Maze Cube",
    "price": 6.9
  },
  "f26": {
    "name": "Worry Stone – Smooth",
    "price": 5.9
  },
  "f27": {
    "name": "Worry Stone – Textured",
    "price": 4.9
  },
  "f28": {
    "name": "Square Frame Spinner",
    "price": 6.9
  },
  "f29": {
    "name": "Gear Pencil Spinner",
    "price": 5.9
  },
  "f30": {
    "name": "Magnetic Bug Spinner",
    "price": 4.9
  },
  "f31": {
    "name": "Print-in-Place Hand Spinner",
    "price": 6.9
  },
  "f32": {
    "name": "Wheel & Tire Spinner",
    "price": 5.9
  },
  "f33": {
    "name": "Bolty Nut & Bolt Spinner",
    "price": 4.9
  },
  "f34": {
    "name": "Ninja Star Gear Spinner",
    "price": 6.9
  },
  "f35": {
    "name": "Ninja Star Spinner",
    "price": 5.9
  },
  "f36": {
    "name": "Hexagon Gear Fidget",
    "price": 4.9
  },
  "f37": {
    "name": "Donut Marble Keychain",
    "price": 6.9
  },
  "f38": {
    "name": "Marble Loop Fidget",
    "price": 5.9
  },
  "f39": {
    "name": "Race Wheel Clicky Spinner",
    "price": 4.9
  },
  "f40": {
    "name": "Clover Magnetic Slider",
    "price": 6.9
  },
  "f41": {
    "name": "Spade Magnetic Slider",
    "price": 5.9
  },
  "f42": {
    "name": "Magnetic Slide Fidget",
    "price": 4.9
  },
  "f43": {
    "name": "Hexagon Snap Slider",
    "price": 6.9
  },
  "f44": {
    "name": "Multi-Action Grip Fidget",
    "price": 5.9
  },
  "f45": {
    "name": "Magnetic Slider Spinner",
    "price": 4.9
  },
  "f46": {
    "name": "Alpha 5-in-1 Fidget",
    "price": 6.9
  },
  "f47": {
    "name": "Oreo Cookie Slider",
    "price": 5.9
  },
  "f48": {
    "name": "Tako Sweet Clicker",
    "price": 4.9
  },
  "f49": {
    "name": "Classic Slide Clicker",
    "price": 6.9
  },
  "f50": {
    "name": "RushSlider Magnetic Fidget",
    "price": 5.9
  }
};
type SavedItem = { id: string; name: string; price: number; quantity: number };
type SavedOrder = {
  customerName?: string; customerEmail?: string; phone?: string; shippingAddress?: string;
  items: SavedItem[]; total: number; status: string; createdAt: number;
  stripeSessionId?: string; paidAt?: number; paymentIntent?: string;
};
const stripeKey = async () => {
  const key = await secrets.readSecret('STRIPE_SECRET_KEY');
  if (!key || !key.startsWith('sk_')) throw new Error('Stripe ist noch nicht korrekt eingerichtet.');
  return key;
};
const stripeFetch = async (path: string, key: string, init?: RequestInit) => {
  const response = await fetch('https://api.stripe.com' + path, {
    ...init,
    headers: { Authorization: 'Bearer ' + key, ...(init?.headers || {}) },
    signal: AbortSignal.timeout(18000),
  });
  const payload = await response.json() as Record<string, unknown>;
  if (!response.ok) {
    const stripeError = payload.error as { message?: string } | undefined;
    throw new Error(stripeError?.message || 'Stripe-Anfrage fehlgeschlagen.');
  }
  return payload;
};
const asObject = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' ? v as Record<string, unknown> : {};
const formatAddress = (v: unknown) => {
  const a = asObject(v);
  return [
    clean(a.line1, 180), clean(a.line2, 180),
    [clean(a.postal_code, 20), clean(a.city, 100)].filter(Boolean).join(' '),
    clean(a.state, 80), clean(a.country, 3),
  ].filter(Boolean).join(', ');
};

type ManagerAttempt = { count: number; startedAt: number; blockedUntil: number };
const managerAttempts = new Map<string, ManagerAttempt>();

async function checkManagerCode(value: unknown, event: unknown): Promise<'ok' | 'invalid' | 'locked' | 'unconfigured'> {
  const headers = asObject(asObject(event).headers);
  const forwarded = clean(headers['x-forwarded-for'] || headers['X-Forwarded-For'], 120);
  const clientKey = (forwarded.split(',')[0] || 'unknown').trim();
  const now = Date.now();
  const previous = managerAttempts.get(clientKey);
  if (previous?.blockedUntil && previous.blockedUntil > now) return 'locked';
  if (previous && now - previous.startedAt > 15 * 60 * 1000) managerAttempts.delete(clientKey);

  let expected = '';
  try {
    expected = await secrets.readSecret('MANAGER_ACCESS_CODE');
  } catch {
    return 'unconfigured';
  }
  if (typeof value === 'string' && value.length > 0 && value === expected) {
    managerAttempts.delete(clientKey);
    return 'ok';
  }

  const current = managerAttempts.get(clientKey);
  const count = current && now - current.startedAt <= 15 * 60 * 1000 ? current.count + 1 : 1;
  managerAttempts.set(clientKey, {
    count,
    startedAt: current && now - current.startedAt <= 15 * 60 * 1000 ? current.startedAt : now,
    blockedUntil: count >= 5 ? now + 15 * 60 * 1000 : 0,
  });
  return count >= 5 ? 'locked' : 'invalid';
}

type ManagerPrintRequest = {
  id: string;
  name: string;
  email: string;
  material: string;
  color: string;
  quantity: number;
  description: string;
  fileName: string;
  filePath: string;
  status: string;
  createdAt: number;
};

export const handler = router({
  'GET /api/_healthcheck': [async () => json({ ok: true })],

  'POST /api/orders/request': [
    async ({ body }) => {
      const v = body as { name?: unknown; email?: unknown; phone?: unknown; address?: unknown; postalCode?: unknown; city?: unknown; items?: unknown };
      const name = clean(v.name, 120);
      const customerEmail = clean(v.email, 180);
      const phone = clean(v.phone, 60);
      const address = clean(v.address, 180);
      const postalCode = clean(v.postalCode, 20);
      const city = clean(v.city, 100);
      if (!name || !validEmail(customerEmail) || !address || !postalCode || !city)
        return error('Bitte fülle alle Pflichtfelder korrekt aus.', 400);
      if (!Array.isArray(v.items) || v.items.length < 1 || v.items.length > 30)
        return error('Dein Warenkorb ist leer oder ungültig.', 400);
      const items: SavedItem[] = [];
      for (const raw of v.items) {
        const item = asObject(raw);
        const id = clean(item.id, 80);
        const quantity = Number(item.quantity);
        const product = productPrices[id];
        if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50)
          return error('Ein Produkt oder eine Menge ist ungültig.', 400);
        const discounted = Date.now() < Date.parse('2027-01-03T00:00:00+01:00');
        const price = discounted ? Math.round(product.price * 80) / 100 : product.price;
        items.push({ id, name: product.name, price, quantity });
      }
      const total = Math.round(items.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
      const orderId = 'g3_req_' + crypto.randomUUID().replace(/-/g, '');
      const createdAt = Date.now();
      const order = { id: orderId, items, total, status: 'awaiting_manual_confirmation', customerName: name, customerEmail, phone, shippingAddress: [address, postalCode + ' ' + city, 'Deutschland'].join(', '), createdAt };
      try {
        const [saved] = await db.add('shop_orders', [order]);
        if (!saved) return error('Die Anfrage konnte nicht gespeichert werden.', 500);
      } catch (err) {
        console.warn('manual order save failed', err);
        return error('Die Anfrage konnte nicht gespeichert werden.', 500);
      }
      let emailSent = true;
      try {
        const result = await email.notifyOwner({
          subject: 'Neue Bestellanfrage – Grazy 3D',
          heading: 'Ein Kunde hat eine unverbindliche Bestellanfrage gesendet. Es wurde noch nichts bezahlt.',
          rows: [
            { label: 'Bestellnummer', value: orderId },
            { label: 'Kunde', value: name },
            { label: 'E-Mail', value: customerEmail },
            { label: 'Telefon', value: phone || 'Nicht angegeben' },
            { label: 'Lieferadresse', value: order.shippingAddress },
            { label: 'Produkte', value: items.map(item => item.quantity + ' × ' + item.name + ' (' + item.price.toFixed(2) + ' EUR/Stück)').join(', ') },
            { label: 'Voraussichtliche Summe', value: total.toFixed(2) + ' EUR' },
            { label: 'Status', value: 'Unbezahlt – bitte Verfügbarkeit bestätigen und Zahlungsart direkt mit dem Kunden abstimmen.' },
          ],
          replyTo: customerEmail,
          idempotencyKey: 'manual-order-email:' + orderId,
        });
        emailSent = result.status === 'sent' || result.status === 'queued' || result.status === 'success';
      } catch (err) {
        emailSent = false;
        console.warn('manual order saved; owner email failed', isEmailError(err) ? err.code : err);
      }
      return json({ ok: true, orderId, emailSent });
    },
  ],

  'POST /api/checkout': [
    async ({ body }) => {
      const v = body as { items?: unknown };
      if (!Array.isArray(v.items) || v.items.length < 1 || v.items.length > 30)
        return error('Dein Warenkorb ist leer oder ungültig.', 400);
      const items: SavedItem[] = [];
      for (const raw of v.items) {
        const item = asObject(raw);
        const id = clean(item.id, 80);
        const quantity = Number(item.quantity);
        const product = productPrices[id];
        if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50)
          return error('Ein Produkt oder eine Menge ist ungültig.', 400);
        const discountedPrice = Date.now() < Date.parse('2027-01-03T00:00:00+01:00')
          ? Math.round(product.price * 80) / 100
          : product.price;
        items.push({ id, name: product.name, price: discountedPrice, quantity });
      }
      const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      if (total <= 0) return error('Der Warenkorb enthält keinen gültigen Gesamtpreis.', 400);
      const orderId = 'g3_' + crypto.randomUUID().replace(/-/g, '');
      try {
        const key = await stripeKey();
        const params = new URLSearchParams();
        params.set('mode', 'payment');
        params.set('success_url', APP_URL + '/?checkout=success&session_id={CHECKOUT_SESSION_ID}');
        params.set('cancel_url', APP_URL + '/?checkout=cancel');
        params.set('locale', 'de');
        params.set('customer_creation', 'always');
        params.append('shipping_address_collection[allowed_countries][]', 'DE');
        params.set('phone_number_collection[enabled]', 'true');
        params.set('metadata[order_id]', orderId);
        items.forEach((item, index) => {
          params.set('line_items[' + index + '][price_data][currency]', 'eur');
          params.set('line_items[' + index + '][price_data][unit_amount]', String(Math.round(item.price * 100)));
          params.set('line_items[' + index + '][price_data][product_data][name]', item.name);
          params.set('line_items[' + index + '][quantity]', String(item.quantity));
        });
        const session = await stripeFetch('/v1/checkout/sessions', key, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: params.toString(),
        }) as { id?: string; url?: string };
        if (!session.id || !session.url) return error('Stripe hat keinen Checkout-Link erstellt.', 502);
        const [saved] = await db.add('shop_orders', [{
          id: orderId, items, total, status: 'checkout_created',
          stripeSessionId: session.id, createdAt: Date.now(),
        }]);
        if (!saved) return error('Die Bestellung konnte nicht vorbereitet werden. Bitte erneut versuchen.', 500);
        return json({ url: session.url });
      } catch (err) {
        console.warn('Stripe checkout creation failed', err);
        return error('Die Zahlung konnte gerade nicht gestartet werden. Bitte versuche es später erneut.', 502);
      }
    },
  ],

  'POST /api/checkout/confirm': [
    async ({ body }) => {
      const v = body as { sessionId?: unknown };
      const sessionId = clean(v.sessionId, 255);
      if (!sessionId || !sessionId.startsWith('cs_')) return error('Ungültige Zahlungsreferenz.', 400);
      try {
        const key = await stripeKey();
        const session = await stripeFetch('/v1/checkout/sessions/' + encodeURIComponent(sessionId), key) as Record<string, unknown>;
        if (session.payment_status !== 'paid') return error('Die Zahlung ist noch nicht bestätigt.', 409);
        const metadata = asObject(session.metadata);
        const orderId = clean(metadata.order_id, 80);
        if (!orderId) return error('Die Bestellnummer fehlt in der Zahlungsreferenz.', 400);
        const [order] = await db.get<SavedOrder>('shop_orders', [orderId], { consistent: true });
        if (!order) return error('Die Bestellung wurde nicht gefunden.', 404);
        if (order.status !== 'paid') {
          const customer = asObject(session.customer_details);
          const shipping = asObject(session.shipping_details);
          const address = formatAddress(shipping.address || customer.address);
          const customerName = clean(shipping.name, 120) || clean(customer.name, 120);
          const customerEmail = clean(customer.email, 180);
          const phone = clean(customer.phone, 40);
          if (!customerEmail || !address) return error('Die Zahlungsdaten enthalten keine vollständige Lieferadresse.', 422);
          const paymentIntent = typeof session.payment_intent === 'string' ? session.payment_intent : '';
          const total = Number(session.amount_total || Math.round(order.total * 100)) / 100;
          const [updated] = await db.tx.update('shop_orders', [{
            id: orderId,
            if: { status: 'checkout_created' },
            record: {
              ...order, status: 'paid', customerName, customerEmail, phone,
              shippingAddress: address, total, paidAt: Date.now(), paymentIntent,
            },
          }], { patch: true });
          if (updated) {
            try {
              const testMode = key.startsWith('sk_test_');
              const mailResult = await email.notifyOwner({
                subject: (testMode ? '[TESTZAHLUNG] ' : '') + 'Neue Grazy 3D-Bestellung',
                heading: testMode
                  ? 'Testbestellung erfolgreich bezahlt – es wurde kein echtes Geld eingezogen.'
                  : 'Eine Bestellung wurde erfolgreich bezahlt.',
                rows: [
                  { label: 'Bestellnummer', value: orderId },
                  { label: 'Modus', value: testMode ? 'Stripe-Testmodus – keine echte Zahlung' : 'Stripe-Livemodus' },
                  { label: 'Kunde', value: customerName || 'Nicht angegeben' },
                  { label: 'E-Mail', value: customerEmail },
                  { label: 'Telefon', value: phone || 'Nicht angegeben' },
                  { label: 'Lieferadresse', value: address },
                  { label: 'Produkte', value: order.items.map(item => item.quantity + ' × ' + item.name).join(', ') },
                  { label: 'Gesamtbetrag', value: total.toFixed(2) + ' EUR' },
                  { label: 'Zahlung', value: testMode ? 'Erfolgreiche Stripe-Testzahlung' : 'Erfolgreich über Stripe' },
                ],
                replyTo: customerEmail,
                idempotencyKey: 'paid-order-email:' + orderId,
              });
              console.info('Grazy 3D owner order email:', mailResult.status);
            } catch (err) {
              console.warn('paid order saved; owner email skipped', isEmailError(err) ? err.code : err);
            }
          }
        }
        return json({ ok: true, orderId });
      } catch (err) {
        console.warn('Stripe payment confirmation failed', err);
        return error('Die Zahlung konnte nicht abschließend geprüft werden.', 502);
      }
    },
  ],

  'POST /api/print-requests': [
    async ({ body }) => {
      const v = body as {
        name?: unknown; email?: unknown; material?: unknown; color?: unknown;
        quantity?: unknown; description?: unknown; fileName?: unknown;
        fileContent?: unknown; fileType?: unknown;
      };
      const name = clean(v.name, 120);
      const customerEmail = clean(v.email, 180);
      const material = clean(v.material, 40);
      const color = clean(v.color, 80);
      const quantity = Number(v.quantity);
      const description = clean(v.description, 3000);
      if (!name || !validEmail(customerEmail) || !material || !color ||
          !Number.isInteger(quantity) || quantity < 1 || quantity > 100 || !description)
        return error('Bitte prüfe deine Angaben und versuche es erneut.', 400);

      const fileNameRaw = clean(v.fileName, 180);
      const fileContent = typeof v.fileContent === 'string' ? v.fileContent : '';
      const fileType = clean(v.fileType, 100) || 'application/octet-stream';
      const allowed = /\.(stl|3mf|obj|zip)$/i.test(fileNameRaw);
      if (fileNameRaw && (!allowed || !fileContent || fileContent.length > 4200000 || !/^[A-Za-z0-9+/=]+$/.test(fileContent)))
        return error('Die Datei ist ungültig oder größer als 3 MB. Erlaubt sind STL, 3MF, OBJ und ZIP.', 400);

      const requestId = 'pr_' + crypto.randomUUID().replace(/-/g, '');
      let filePath = '';
      if (fileNameRaw) {
        filePath = 'print-requests/' + requestId + '/' + fileNameRaw.replace(/[^a-zA-Z0-9._-]/g, '_');
        try {
          const [written] = await storage.write([{ path: filePath, content: fileContent, contentType: fileType }]);
          if (!written) return error('Die Datei konnte nicht gespeichert werden. Bitte versuche es erneut.', 502);
        } catch (err) {
          console.warn('print request file upload failed', err);
          return error('Datei-Upload fehlgeschlagen. Bitte versuche es erneut.', 502);
        }
      }

      const [saved] = await db.add('shop_print_requests', [{
        id: requestId, name, email: customerEmail, material, color, quantity,
        description, fileName: fileNameRaw, filePath, status: 'new', createdAt: Date.now(),
      }]);
      if (!saved) {
        if (filePath) { try { await storage.delete([filePath]); } catch {} }
        return error('Die Druckanfrage konnte nicht gespeichert werden.', 500);
      }
      try {
        await email.notifyOwner({
          subject: 'Neue Druckanfrage – Grazy 3D',
          heading: 'Ein Kunde möchte etwas drucken lassen.',
          rows: [
            { label: 'Anfrage', value: requestId },
            { label: 'Name', value: name },
            { label: 'E-Mail', value: customerEmail },
            { label: 'Material', value: material },
            { label: 'Farbe', value: color },
            { label: 'Stückzahl', value: String(quantity) },
            { label: 'Beschreibung', value: description },
            { label: 'Datei', value: fileNameRaw || 'Keine Datei hochgeladen' },
            { label: 'Datei', value: fileNameRaw ? fileNameRaw + ' – nur im geschützten Manager-Bereich abrufbar' : 'Keine Datei hochgeladen' },
          ],
          replyTo: customerEmail,
          idempotencyKey: 'print-request:' + requestId,
        });
      } catch (err) {
        console.warn('print request saved; owner notification skipped', isEmailError(err) ? err.code : err);
      }
      return json({ id: requestId });
    },
  ],

  'POST /api/manager/requests': [
    async ({ body, event }) => {
      const v = body as { code?: unknown };
      const access = await checkManagerCode(v?.code, event);
      if (access === 'locked') return error('Zu viele falsche Versuche. Bitte warte 15 Minuten.', 429);
      if (access === 'unconfigured') return error('Der Manager-Zugang ist nicht konfiguriert.', 503);
      if (access !== 'ok') return error('Der Zugangscode ist nicht korrekt.', 401);

      try {
        const page = await db.list<ManagerPrintRequest>('shop_print_requests', { limit: 100 });
        const sorted = [...page.items].sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
        const filePaths = sorted.map(item => item.filePath).filter((path): path is string => typeof path === 'string' && path.length > 0);
        const signedFiles = filePaths.length ? await storage.url(filePaths) : [];
        const urls = new Map(signedFiles.map(file => [file.path, file.url]));
        const requests = sorted.map(item => ({
          id: item.id,
          name: item.name,
          email: item.email,
          material: item.material,
          color: item.color,
          quantity: item.quantity,
          description: item.description,
          fileName: item.fileName || '',
          fileUrl: item.filePath ? urls.get(item.filePath) || '' : '',
          status: item.status,
          createdAt: item.createdAt,
        }));
        return json({ requests, moreAvailable: Boolean(page.nextToken) });
      } catch (err) {
        console.warn('manager request list failed', err);
        return error('Die Druckanfragen konnten gerade nicht geladen werden.', 500);
      }
    },
  ],

  'POST /api/inquiries': [
    async ({ body }) => {
      const v = body as { name?: unknown; email?: unknown; idea?: unknown };
      const name = clean(v.name, 120), customerEmail = clean(v.email, 180), idea = clean(v.idea, 4000);
      if (!name || !validEmail(customerEmail) || !idea)
        return error('Bitte fülle alle Felder korrekt aus.', 400);
      const [id] = await db.add('shop_inquiries', [{
        name, email: customerEmail, idea, status: 'new', createdAt: Date.now(),
      }]);
      if (!id) return error('Anfrage konnte nicht gespeichert werden.', 500);
      try {
        await email.notifyOwner({
          subject: 'Neue individuelle Grazy 3D-Anfrage',
          rows: [
            { label: 'Name', value: name },
            { label: 'E-Mail', value: customerEmail },
            { label: 'Idee', value: idea },
          ],
          replyTo: customerEmail,
          idempotencyKey: 'inquiry:' + id,
        });
      } catch (err) {
        console.warn('inquiry saved; notification skipped', isEmailError(err) ? err.code : err);
      }
      return json({ id });
    },
  ],
});
