# Ecommerce Web Application

A responsive ecommerce web application built using React, TypeScript, MobX, Context API, and React Router.  
This project was created as part of an assignment to demonstrate frontend development skills, API integration, routing, state management, responsive UI handling, and testing practices.

---

# Objective

The objective of this project is to create a basic ecommerce web application where users can:

- Browse products
- View detailed product information
- Filter products by categories
- Add items to cart
- View cart totals
- Experience responsive UI and smooth interactions

---

# Features

## Home Page (Product Listing)

- Displayed products in a responsive grid layout
- Each product card contains:
  - Product Image
  - Product Title
  - Product Price
  - Add To Cart Button
- Clicking product image opens Product Details page
- Products are fetched dynamically from API
- Category filters are fetched dynamically from API
- Category based filtering calls APIs directly
- No local filtering implemented

---

## Category Filters

- Horizontal scrollable category section
- Category image with category name
- API based category filtering
- "View More" functionality implemented for categories/products
- Responsive category UI

---

## Product Detail Page

- Dynamic routing implemented using:
```bash
/product/:id/details