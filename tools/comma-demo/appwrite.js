// In-browser stand-in for react-native-appwrite, used only by the portfolio
// demo. Data lives in memory: nothing is sent anywhere, and a reload resets it.
const HOUR = 3600e3;
const DAY = 24 * HOUR;
const ago = (ms) => new Date(Date.now() - ms).toISOString();
const ahead = (ms) => new Date(Date.now() + ms).toISOString();
let counter = 0;
export const ID = { unique: () => `demo_${Date.now().toString(36)}_${(counter += 1)}` };

const op = (type) => (field, value) => ({ type, field, value });
export const Query = {
  equal: op('equal'),
  orderDesc: op('desc'),
  orderAsc: op('asc'),
  limit: (value) => ({ type: 'limit', value }),
};

const picture = (emoji, from, to) =>
  // React Native Web encodes this itself, so it has to stay plain here.
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="${from}"/><circle cx="300" cy="300" r="215" fill="${to}"/><text x="300" y="310" font-size="240" text-anchor="middle" dominant-baseline="central">${emoji}</text></svg>`;

const ME = 'guest';
const people = {
  meera: 'Meera', arjun: 'Arjun', zoya: 'Zoya', kabir: 'Kabir', nisha: 'Nisha',
};

const goods = [
  ['cycle', 'Red city cycle', 'Two years old, new tyres and a very loud bell. Selling because I moved closer to work.', 3200, 'Vehicles', 'Good', 'meera', '🚲', '#F9DCC4', '#F8AD9D', 2 * HOUR, 25, { boosted: true, history: [4000, 3600] }],
  ['guitar', 'Acoustic guitar with bag', 'Great for beginners. One string was just replaced, and it comes with a capo.', 2500, 'Music', 'Like New', 'arjun', '🎸', '#E3EBD3', '#B7C9A0', 5 * HOUR, 20, {}],
  ['novels', 'Box of 12 novels', 'Mostly mysteries. Free to anyone who will read them and pass them on.', 0, 'Books', 'Good', 'zoya', '📚', '#D8E2F1', '#A9BFE0', 8 * HOUR, 3, {}],
  ['lamp', 'Desk lamp', 'Warm light, bendy neck, perfect for late-night study.', 450, 'Electronics', 'Like New', 'nisha', '💡', '#FFF0C2', '#FFD966', 20 * HOUR, 14, {}],
  ['plant', 'Monstera that needs a home', 'She is thriving but I am moving. Pot included.', 600, 'Garden', 'Good', 'zoya', '🪴', '#D7EBDD', '#A3CDB0', DAY, 2, {}],
  ['camera', 'Film camera', 'Tested with one roll last month. Comes with a strap and a case.', 5800, 'Electronics', 'Good', 'kabir', '📷', '#E6DDF2', '#C4B1E0', 2 * DAY, 18, {}],
  ['chair', 'Study chair', 'Comfortable, with one tiny scratch on the back leg.', 900, 'Furniture', 'Fair', 'arjun', '🪑', '#F4E1D2', '#E0B89A', 3 * DAY, 9, {}],
  ['skates', 'Roller skates, size 6', 'Used four times. I fell four times.', 1400, 'Sports', 'Like New', 'meera', '🛼', '#FAD9E6', '#F1A9C6', 4 * DAY, 11, {}],
];
const mine = ['mug', 'Hand-painted mug set', 'Set of four. Each one is a little different.', 700, 'Kitchen', 'New', ME, '☕', '#F6E2C8', '#E5B97E', 6 * HOUR, 22, {}];

const listing = (community, [key, title, description, price, category, condition, seller, emoji, from, to, age, days, extra], i) => ({
  $id: `${community}_${key}`,
  $createdAt: ago(age), $updatedAt: ago(age),
  title, description, price, category, condition,
  community_id: community,
  seller_id: seller, seller_name: seller === ME ? 'Guest' : people[seller],
  image_url: picture(emoji, from, to),
  status: 'active', expires_at: ahead(days * DAY),
  is_boosted: !!extra.boosted, boost_expires_at: extra.boosted ? ahead(5 * DAY) : null,
  is_anonymous: false, seller_is_available: true, seller_is_verified: seller === 'meera',
  react_eyes: (i * 7) % 12 + 2, react_heart: (i * 5) % 9 + 1, react_fire: (i * 3) % 6,
  price_history: JSON.stringify((extra.history ?? []).map((p, n) => ({ price: p, date: ago((9 - n * 4) * DAY) }))),
});

const yesterday = ago(DAY).split('T')[0];
const profile = (id, name, points, extra = {}) => ({ $id: id, $createdAt: ago(60 * DAY), name, email: `${id}@example.com`, bio: '', points, streak: 0, badges: [], joined_communities: [], ...extra });
const review = (seller, who, rating, comment, age) => ({ $id: ID.unique(), $createdAt: ago(age), reviewer_id: who, reviewer_name: people[who], seller_id: seller, listing_id: 'general', rating, comment });
const message = (listingId, from, to, text, age) => ({ $id: ID.unique(), $createdAt: ago(age), listing_id: listingId, sender_id: from, sender_name: from === ME ? 'Guest' : people[from], receiver_id: to, text, is_read: false });

const db = {
  listings: ['c1', 'c2', 'c3', 'c4', 'c5'].flatMap((c) => [...goods, mine].map((g, i) => listing(c, g, i))),
  profiles: [
    profile(ME, 'Guest', 140, { bio: 'Just looking around ✨', streak: 4, last_checkin: yesterday, badges: ['first_listing', 'first_donation'] }),
    profile('meera', 'Meera', 320, { bio: 'Decluttering, one cycle at a time.', verification_status: 'verified', badges: ['first_sale', 'power_seller', 'legend'] }),
    profile('zoya', 'Zoya', 265, { bio: 'Plants and paperbacks.', badges: ['generous', 'first_donation'] }),
    profile('arjun', 'Arjun', 180, { badges: ['first_sale', 'century'] }),
    profile('kabir', 'Kabir', 95), profile('nisha', 'Nisha', 60),
  ],
  messages: ['c1', 'c2', 'c3', 'c4', 'c5'].flatMap((c) => [
    message(`${c}_mug`, 'nisha', ME, 'Hi! Is the mug set still available?', 3 * HOUR),
    message(`${c}_mug`, ME, 'nisha', 'Yes! Want to pick it up tomorrow?', 2.8 * HOUR),
    message(`${c}_mug`, 'nisha', ME, 'Perfect, after 5 works for me 😊', 2.5 * HOUR),
  ]),
  transactions: [
    { $id: 't1', $createdAt: ago(6 * HOUR), created_at: ago(6 * HOUR), user_id: ME, type: 'post', listing_id: 'mug', listing_title: 'Hand-painted mug set', points_earned: 10 },
    { $id: 't2', $createdAt: ago(9 * DAY), created_at: ago(9 * DAY), user_id: ME, type: 'donate', listing_id: 'x', listing_title: 'Winter jacket', points_earned: 25 },
  ],
  reviews: [
    review('meera', 'arjun', 5, 'Super friendly, and exactly as described.', 3 * DAY),
    review('meera', 'nisha', 4, 'Quick reply and easy pickup.', 12 * DAY),
    review('zoya', 'kabir', 5, 'The plant is doing great!', 6 * DAY),
    review(ME, 'zoya', 5, 'Lovely to deal with.', 8 * DAY),
  ],
  follows: [{ $id: 'f1', $createdAt: ago(DAY), follower_id: ME, following_id: 'zoya' }],
  offers: ['c2'].map((c) => ({ $id: 'o1', $createdAt: ago(HOUR), listing_id: `${c}_mug`, listing_title: 'Hand-painted mug set', buyer_id: 'nisha', buyer_name: 'Nisha', seller_id: ME, amount: 600, status: 'pending' })),
  communities: [], reports: [], blocks: [],
};

const copy = (doc) => ({ ...doc });
const pause = () => new Promise((resolve) => setTimeout(resolve, 120));
const listeners = new Set();
const announce = (payload) => listeners.forEach((fn) => fn({ payload: copy(payload) }));

export class Client {
  setEndpoint() { return this; }
  setProject() { return this; }
  setPlatform() { return this; }
  subscribe(_channel, fn) { listeners.add(fn); return () => listeners.delete(fn); }
}

let signedIn = true;
export class Account {
  async get() {
    await pause();
    if (!signedIn) throw new Error('Not signed in');
    return { $id: ME, name: 'Guest', email: 'guest@example.com' };
  }
  async create(_id, email, _password, name) { return { $id: ME, name, email }; }
  async createEmailPasswordSession() { signedIn = true; }
  async deleteSession() { signedIn = false; }
}

const REPLIES = ['Hey! Yes, it’s still available 😊', 'Sure, that works. Shall we meet near the main gate?', 'Great, see you then!'];
let replies = 0;

export class Databases {
  async listDocuments(_db, name, queries = []) {
    await pause();
    let docs = [...(db[name] ?? [])];
    let limit = Infinity;
    for (const q of queries) {
      if (q.type === 'equal') {
        const wanted = Array.isArray(q.value) ? q.value : [q.value];
        docs = docs.filter((d) => wanted.includes(d[q.field]));
      } else if (q.type === 'limit') limit = q.value;
      else {
        const sign = q.type === 'desc' ? -1 : 1;
        docs.sort((a, b) => (a[q.field] > b[q.field] ? sign : a[q.field] < b[q.field] ? -sign : 0));
      }
    }
    return { total: docs.length, documents: docs.slice(0, limit).map(copy) };
  }
  async getDocument(_db, name, id) {
    const doc = db[name]?.find((d) => d.$id === id);
    if (!doc) throw new Error('Not found');
    return copy(doc);
  }
  async createDocument(_db, name, id, data) {
    await pause();
    const now = new Date().toISOString();
    const doc = { ...data, $id: id, $createdAt: now, $updatedAt: now };
    if (name === 'profiles') db.profiles = db.profiles.filter((p) => p.$id !== id);
    db[name].push(doc);
    if (name === 'messages') {
      announce(doc);
      if (doc.sender_id === ME && people[doc.receiver_id]) {
        setTimeout(() => {
          const reply = message(doc.listing_id, doc.receiver_id, ME, REPLIES[Math.min(replies, REPLIES.length - 1)], 0);
          replies += 1;
          db.messages.push(reply);
          announce(reply);
        }, 1600);
      }
    }
    return copy(doc);
  }
  async updateDocument(_db, name, id, data) {
    const doc = db[name]?.find((d) => d.$id === id);
    if (!doc) throw new Error('Not found');
    Object.assign(doc, data, { $updatedAt: new Date().toISOString() });
    return copy(doc);
  }
  async deleteDocument(_db, name, id) {
    db[name] = db[name].filter((d) => d.$id !== id);
  }
}

export class Storage {
  async createFile() { throw new Error('Photo uploads are switched off in this demo.'); }
}
