# 🚀 Modern.Shop — Premium eCommerce Analytics Dashboard

A high-performance React application that bridges the gap between static big data and a dynamic shopping experience. This project processes a dataset of **9,994 retail transactions** from a CSV and merges it with a live user shopping flow.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_Icons-61DAFB?style=for-the-badge&logo=lucide&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-222222?style=for-the-badge&logo=recharts&logoColor=61DAFB)

## ✨ Core Features

### 🛒 Dynamic Storefront
- **CSV Data Engine:** Parses `superstore.csv` on the fly using **PapaParse**.
- **Live Search & Filtering:** Instant filtering by product name and category.
- **Dynamic Product Detail:** Unique pages for all 9,994 items with specific image generation.

### 📊 Real-Time Analytics
- **Merged Data Streams:** The dashboard combines historical CSV data with the user's current session orders.
- **Interactive Visualization:** Responsive bar charts (Recharts) that update immediately upon checkout.
- **Revenue Tracking:** Live tracking of Total Sales, Profit Margins, and Order Count.

### 💳 Complete Checkout Flow
- **Cart Management:** Persistent shopping cart with quantity controls and total calculations.
- **Secure Checkout:** Multi-step form with address validation and payment method selection (Card, UPI, COD).
- **Persistent History:** Uses **LocalStorage** to save "Alex Rivera's" order history across browser refreshes.

## 🛠️ Tech Stack

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS
- **Icons:** Lucide-React
- **Charts:** Recharts
- **Data Parsing:** PapaParse
- **Routing:** React Router v6
- **State Management:** Context API (User, Cart, and History)

## 📁 Project Structure

```text
src/
├── components/     # Reusable UI (Navbar, StatCards)
├── context/        # Global state (CartContext, UserContext)
├── pages/          # Full-page views
│   ├── Home.jsx           # Storefront
│   ├── ProductDetail.jsx  # Dynamic specs
│   ├── Cart.jsx           # Quantity management
│   ├── Checkout.jsx       # Payment & Address
│   ├── Orders.jsx         # Persistent History
│   ├── Profile.jsx        # Account Stats
│   └── Dashboard.jsx      # Analytics Sync
└── App.jsx         
# Routing & Layout



Future Roadmap
[ ] Implement a real backend (Node.js/Express)

[ ] Add User Authentication (Firebase or Auth0)

[ ] PDF Invoice Generation for completed orders

[ ] Advanced Time-Series forecasting in Analytics page



Developed with  by [Donthi Manognya]