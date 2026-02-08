# 📖 Example Usage Guide

## Test User Credentials (Example)

For testing purposes, you can use these example credentials:

**Username:** `sarayu`  
**Password:** `test123`

(Or create your own username and password during signup!)

---

## Step-by-Step Testing Flow

### 1. Create Account (Signup)

1. Open `http://localhost:5173`
2. Click **"Don't have an account? Sign Up"**
3. Enter:
   - Username: `sarayu`
   - Password: `test123`
4. Click **"Sign Up"**
5. Success message: "Signup successful! Please login."

### 2. Login

1. Enter:
   - Username: `sarayu`
   - Password: `test123`
2. Click **"Login"**
3. You'll see: **"Welcome, sarayu!"**

### 3. Browse and Shop

1. View all available items
2. Click **"Add"** button on any item
3. Success toast: "Item added to cart!"
4. Add multiple items (3-4 items recommended)

### 4. View Cart

1. Click blue **"Cart"** button
2. Alert will show:
   ```
   Your Cart:
   
   Laptop (Qty: 1)
   Wireless Mouse (Qty: 1)
   USB-C Hub (Qty: 1)
   ```

### 5. Checkout (Place Order)

1. Click green **"Checkout"** button
2. Success toast: "Order placed successfully!"
3. Cart is now empty

### 6. View Order History

1. Click purple **"Orders"** button
2. Alert will show all previous orders:
   ```
   Your Order History:
   
   Order 1: $1109.97 - 2/7/2026
   Order 2: $49.99 - 2/7/2026
   ```

### 7. Logout

1. Click red **"Logout"** button
2. Redirected to login page
3. Token cleared - can now login from another device

---

## Single Device Login Test

### Test the Single-Device Restriction:

**Browser 1:**
1. Login with `sarayu` / `test123`
2. Stay logged in

**Browser 2 (Incognito/Different Browser):**
1. Try to login with same `sarayu` / `test123`
2. You'll see error: **"You are already logged in on another device."**

**To login again:**
1. Go back to Browser 1
2. Click "Logout"
3. Now Browser 2 can login successfully!

---

## API Testing with Postman

### Get Token First:

**POST** `http://localhost:5000/users/login`

**Body (JSON):**
```json
{
  "username": "sarayu",
  "password": "test123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "sarayu"
}
```

Copy the token for protected endpoints!

### Test Protected Endpoints:

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**GET Cart:**
```
GET http://localhost:5000/carts
```

**GET Orders:**
```
GET http://localhost:5000/orders
```

---

## Create Additional Test Users

You can create multiple users for testing:

- Username: `sarayu`, Password: `test123`
- Username: `testuser`, Password: `password123`
- Username: `demo`, Password: `demo123`

Each user has their own:
- Separate cart
- Separate order history
- Independent session (single device rule applies)

---

## Welcome Message

After successful login, you'll always see:

**"Welcome, [your-username]!"**

For example:
- Logged in as `sarayu` → "Welcome, sarayu!"
- Logged in as `testuser` → "Welcome, testuser!"

---

**Happy Testing! 🎉**
