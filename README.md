# EMI Calculator

A responsive loan EMI calculator built with React, Vite and Tailwind CSS. Move the sliders to see your monthly payment, total interest and the principal vs interest split.

**Live demo:** emi-calculator-alpha-umber.vercel.app

## Features

- Sliders for loan amount, interest rate and tenure (in months)
- Monthly EMI, principal, total interest and total payment
- Donut chart and horizontal bar showing principal vs interest
- Amounts in Indian rupee format
- Responsive layout for phone and desktop

## Tech stack

- React
- Vite
- Tailwind CSS

## How it works

`EMI = P × r / (1 − (1 + r)^−n)`

- `P`: loan amount
- `r`: monthly interest rate (annual rate / 1200)
- `n`: tenure in months

At 0% interest, the EMI is simply `P / n`.

`App` holds the three inputs in state. The EMI, totals and chart share are calculated from them on every render.

## Project structure

```
src/
├── App.jsx      # state and layout
├── Slider.jsx   # reusable slider
├── Charts.jsx   # donut and horizontal bar
├── emi.js       # EMI calculation and currency format
├── index.css    # Tailwind import
└── main.jsx     # entry point
```

## Run locally

```bash
git clone https://github.com/Satyamace/emi-calculator.git
cd emi-calculator
npm install
npm run dev
```

## Future improvements

- Input boxes for typing exact values

## Author

Satyam Kumar Trivedi ([@Satyamace](https://github.com/Satyamace))
