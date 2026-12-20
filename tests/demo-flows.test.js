import test from "node:test";
import assert from "node:assert/strict";
import {
  authenticateDemoUser,
  isAuthenticatedUser,
  logoutDemoUser,
  readCurrentDemoUser,
  registerDemoUser,
  saveCurrentDemoUser,
  updateDemoProfile,
} from "../src/services/auth.js";
import {
  calculateStay,
  readDemoBookings,
  saveDemoBooking,
} from "../src/services/bookings.js";
import { filterAndSortHotels } from "../src/services/hotelFilters.js";
import hotels from "../src/data/hotels.js";
import { formatCurrency } from "../src/utils/formatCurrency.js";

function createStorage() {
  const values = new Map();
  return {
    getItem: (key) => (values.has(key) ? values.get(key) : null),
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
}

test("registration authenticates the account and rejects invalid credentials", () => {
  const storage = createStorage();
  const user = registerDemoUser(
    {
      name: "Alex Traveler",
      email: "Alex@example.com",
      phone: "+1 555 123 4567",
      password: "staysafe123",
      confirmPassword: "staysafe123",
    },
    storage,
  );
  assert.equal(user.name, "Alex Traveler");
  assert.equal(
    authenticateDemoUser("ALEX@example.com", "staysafe123", storage).id,
    user.id,
  );
  assert.equal(
    authenticateDemoUser("alex@example.com", "incorrect1", storage),
    null,
  );
});

test("registration blocks duplicate emails and mismatched passwords", () => {
  const storage = createStorage();
  const details = {
    name: "Alex Traveler",
    email: "alex@example.com",
    phone: "5555555555",
    password: "staysafe123",
    confirmPassword: "staysafe123",
  };
  registerDemoUser(details, storage);
  assert.throws(
    () => registerDemoUser({ ...details, email: "ALEX@example.com" }, storage),
    /already exists/,
  );
  assert.throws(
    () =>
      registerDemoUser(
        {
          ...details,
          email: "new@example.com",
          confirmPassword: "different123",
        },
        storage,
      ),
    /do not match/,
  );
});

test("current user persists and logout clears the session", () => {
  const storage = createStorage();
  const user = {
    id: "u-1",
    name: "Alex",
    email: "alex@example.com",
    phone: "5555555555",
  };
  saveCurrentDemoUser(user, storage);
  assert.deepEqual(readCurrentDemoUser(storage), user);
  logoutDemoUser(storage);
  assert.equal(readCurrentDemoUser(storage), null);
});

test("protected account routes only accept a complete current user", () => {
  assert.equal(isAuthenticatedUser(null), false);
  assert.equal(isAuthenticatedUser({ id: "u-1" }), false);
  assert.equal(
    isAuthenticatedUser({ id: "u-1", email: "alex@example.com" }),
    true,
  );
});

test("profile edits persist and duplicate profile email is rejected", () => {
  const storage = createStorage();
  const alex = registerDemoUser(
    {
      name: "Alex",
      email: "alex@example.com",
      phone: "5555555555",
      password: "staysafe123",
      confirmPassword: "staysafe123",
    },
    storage,
  );
  registerDemoUser(
    {
      name: "Jamie",
      email: "jamie@example.com",
      phone: "5555555556",
      password: "staysafe123",
      confirmPassword: "staysafe123",
    },
    storage,
  );
  saveCurrentDemoUser(alex, storage);
  const updated = updateDemoProfile(
    alex,
    {
      name: "Alex Rivera",
      email: "alex.r@example.com",
      phone: "+1 555 222 3333",
    },
    storage,
  );
  assert.equal(
    authenticateDemoUser("alex.r@example.com", "staysafe123", storage).name,
    "Alex Rivera",
  );
  assert.deepEqual(readCurrentDemoUser(storage), updated);
  assert.throws(
    () =>
      updateDemoProfile(
        updated,
        { name: "Alex", email: "jamie@example.com", phone: "5555555555" },
        storage,
      ),
    /already used/,
  );
});

test("booking estimate counts nights and rooms and saves a local record", () => {
  const storage = createStorage();
  const estimate = calculateStay({
    checkIn: "2027-02-10",
    checkOut: "2027-02-13",
    pricePerNight: 5000,
    rooms: 2,
  });
  assert.deepEqual(estimate, { nights: 3, subtotal: 30000, total: 30000 });
  assert.throws(
    () =>
      calculateStay({
        checkIn: "2027-02-13",
        checkOut: "2027-02-10",
        pricePerNight: 5000,
        rooms: 1,
      }),
    /after check-in/,
  );
  const booking = {
    bookingId: "SF-123",
    hotelId: "h01",
    total: estimate.total,
  };
  saveDemoBooking(booking, storage);
  assert.deepEqual(readDemoBookings(storage), [booking]);
  assert.equal(formatCurrency(readDemoBookings(storage)[0].total), "₹30,000");
});

test("INR formatter uses Indian digit grouping and hotel prices remain numeric", () => {
  assert.equal(formatCurrency(123456), "₹1,23,456");
  assert.equal(hotels.length, 22);
  assert.ok(
    hotels.every(
      (hotel) =>
        typeof hotel.pricePerNight === "number" &&
        hotel.pricePerNight >= 800 &&
        hotel.pricePerNight <= 30000,
    ),
  );
});

test("INR price filters and numeric price sorting work", () => {
  const base = {
    minPrice: 800,
    maxPrice: 10000,
    minRating: 0,
    amenities: [],
    sort: "price-asc",
  };
  const filtered = filterAndSortHotels(hotels, "", base);
  assert.ok(filtered.length > 0);
  assert.ok(
    filtered.every(
      (hotel) => hotel.pricePerNight >= 800 && hotel.pricePerNight <= 10000,
    ),
  );
  assert.ok(
    filtered.every(
      (hotel, index) =>
        index === 0 || filtered[index - 1].pricePerNight <= hotel.pricePerNight,
    ),
  );
  const luxury = filterAndSortHotels(hotels, "", {
    ...base,
    minPrice: 10000,
    maxPrice: 30000,
    sort: "price-desc",
  });
  assert.ok(
    luxury.every(
      (hotel) => hotel.pricePerNight >= 10000 && hotel.pricePerNight <= 30000,
    ),
  );
  assert.ok(
    luxury.every(
      (hotel, index) =>
        index === 0 || luxury[index - 1].pricePerNight >= hotel.pricePerNight,
    ),
  );
});
