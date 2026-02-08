# 🚀 QUICK START - For Sarayu

## Ready-to-Use Login Credentials

**Username:** `sarayu`  
**Password:** `test123`

These credentials will be pre-created for you!

---

## Step-by-Step Setup

### STEP 1: Extract Project
1. Extract the ZIP file
2. Open in VS Code or your editor

---

### STEP 2: Install Backend Dependencies

Open Terminal 1:

```bash
cd backend
npm install
```

Wait for installation to complete...

---

### STEP 3: Create Default User (Important!)

In the same terminal (backend folder):

```bash
node createDefaultUser.js
```

**You should see:**
```
✅ Connected to MongoDB
✅ Default user created successfully!

📝 Login Credentials:
   Username: sarayu
   Password: test123

🎉 You can now login with these credentials!
```

**This creates the "sarayu" account automatically!**

---

### STEP 4: Add Sample Items

```bash
node addSampleItems.js
```

**You should see:**
```
✅ Connected to MongoDB
🗑️  Cleared existing items
✅ Added 8 sample items to database
```

---

### STEP 5: Start Backend Server

```bash
npm start
```

**You should see:**
```
Server running on port 5000
MongoDB connected successfully
```

**Keep this terminal running!** ✅

---

### STEP 6: Install Frontend Dependencies

Open **NEW Terminal 2**:

```bash
cd frontend
npm install
```

Wait for installation...

---

### STEP 7: Start Frontend

```bash
npm run dev
```

**You should see:**
```
VITE ready in 500 ms
➜ Local: http://localhost:5173/
```

**Keep this terminal running too!** ✅

---

### STEP 8: Open in Browser

1. Open browser
2. Go to: **http://localhost:5173**
3. You'll see the login page

---

### STEP 9: Login!

**Enter:**
- Username: `sarayu`
- Password: `test123`

**Click "Login"**

**You'll see:** "Welcome, sarayu!" 🎉

---

## ✅ Complete Command Summary

```bash
# Terminal 1 - Backend Setup
cd backend
npm install
node createDefaultUser.js      # Creates sarayu account
node addSampleItems.js         # Adds products
npm start                      # Starts server

# Terminal 2 - Frontend Setup
cd frontend
npm install
npm run dev

# Browser
http://localhost:5173
Login: sarayu / test123
```

---

## 🎯 What You'll See

1. **Login Page** - Blue gradient background
2. **Enter** - Username: sarayu, Password: test123
3. **After Login:**
   - "Welcome, sarayu!" at the top
   - Grid of 8 products
   - Checkout, Cart, Orders, Logout buttons

---

## 🛍️ Try Shopping!

1. Click **"Add"** on Laptop ($999.99)
2. Click **"Add"** on Mouse ($29.99)
3. Click **"Add"** on Keyboard ($79.99)
4. Click blue **"Cart"** button → See your items!
5. Click green **"Checkout"** → Order placed! 🎉
6. Click purple **"Orders"** → See your order history!

---

## 🚨 Troubleshooting

### "User already exists"
- This means sarayu account is already created
- Just skip `createDefaultUser.js` and continue to `npm start`

### "Cannot connect to database"
- Make sure MongoDB is running
- Windows: Open Services → Start MongoDB
- Mac: `brew services start mongodb-community`

### "No items showing"
- Make sure you ran: `node addSampleItems.js`

### "Port 5000 already in use"
- Close other apps using port 5000
- Or kill the process

---

## 📝 Important Notes

1. **Two terminals must be running:**
   - Terminal 1: Backend (port 5000)
   - Terminal 2: Frontend (port 5173)

2. **MongoDB must be running** (usually auto-starts)

3. **Default user is pre-created:**
   - Username: sarayu
   - Password: test123
   - No need to signup!

4. **Can't login from 2 devices:**
   - Single device login feature
   - Logout first to login elsewhere

---

## 🎊 You're All Set!

- ✅ Backend running
- ✅ Frontend running
- ✅ User "sarayu" created
- ✅ 8 products loaded
- ✅ Ready to login!

**Just open http://localhost:5173 and login with sarayu/test123!**

---

**Happy Shopping! 🛍️**
