# BuyBee Ecommerce Frontend

🔗 **BuyBee Ecommerce Live Site:** ([YOUR_LIVE_LINK_HERE](https://buy-bee-ecommerce-website.vercel.app/))

---

## Project Overview

BuyBee is a **pixel-perfect, fully responsive frontend** of an Ecommerce website based on the provided Figma design.

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Sliders:** Swiper.js
- **Icons:** react-icons
- **Ratings:** @smastrom/react-rating

---

## 📂 Project Structure

```
app/
 ├─ layout.tsx                # Root layout
 ├─ page.tsx                  # Home page
 ├─ components/               # Reusable components
 │    ├─ Navbar.tsx
 │    ├─ CategoryMenuBar.tsx
 │    ├─ AsideMenu.tsx
 │    ├─ Hero.tsx
 │    ├─ Footer.tsx
 │    ├─ BestProducts.tsx
 │    ├─ Brand.tsx
 │    ├─ Category.tsx
 │    ├─ NewArrival.tsx
 │    └─ Products.tsx
 ├─ public/                    # Dummy JSON data
 │    └─ data/products.json
 ├─ signin/page.tsx
 ├─ signup/page.tsx
 ├─ contact/page.tsx
 ├─ product/page.tsx           # Product Details
 ├─ cart/page.tsx
 └─ checkOut/page.tsx
```

---

## Data Handling

- Dummy JSON data in `public/data/products.json`

```json
{
  "id": 1,
  "name": "Redmi Note 12",
  "price": 250,
  "prev_price": 300,
  "rating": 4.5,
  "img": "/images/redmi12.png",
  "off": 20,
  "status": "new"
}
```

---

## Styling & Responsiveness

- Mobile-first design
- Tailwind CSS for all styling
- shadcn/ui for buttons, modals, inputs
- React-rating for fractional stars
- Swiper.js for responsive sliders

---

## Run Locally

1. Clone the repository:

```bash
git clone https://github.com/salimakhond/BuyBee_Ecommerce_Website.git
```

2. Navigate into the project folder:

```bash
cd BuyBee_Ecommerce_Website
```

3. Install dependencies:

```bash
npm install
```

4. Run development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment

- Push code to public GitHub repository
- Deploy on **Vercel**
- Include live demo link in README

---

## Author

- Salauddin Salim
