# EMI Calculator

A responsive loan EMI calculator built with **React, Vite and Tailwind CSS**. Enter a loan amount, interest rate and tenure to see the monthly EMI, the interest you will pay, the total payment and a donut chart of principal vs interest.

**Live demo:** emi-calculator-alpha-umber.vercel.app


## Why I built it

I wanted a project where user input drives state, state drives a calculation, and the calculation drives the UI. An EMI calculator is a small, real-world way to practise that flow, along with reusable components, edge cases and responsive layout.

## Features

- Three inputs: loan amount (₹), interest rate (% per year) and tenure (months)
- Each input is a number box with a placeholder, plus a slider that stays in sync with it
- Fields start empty, and the typed value has no upper limit (the slider's range grows to match a large typed value)
- Monthly EMI, loan amount, interest and total payment
- Donut chart showing the principal vs interest split, with the total in the centre and a colour key with rupee amounts and percentages
- Clear button to reset all fields and check another loan
- Indian rupee formatting (for example ₹15,20,109)
- Responsive layout: one column on phones, two columns from medium screens up

## Tech stack

| Tool | Used for |
|---|---|
| React | Components and state (`useState`) |
| Vite | Dev server and build |
| Tailwind CSS v4 | Styling and responsive layout |

## How the EMI is calculated

```
EMI = P × r / (1 − (1 + r)^−n)
```

- `P` is the loan amount
- `r` is the monthly interest rate (annual rate ÷ 12 ÷ 100)
- `n` is the number of months

At 0% interest the EMI is simply `P / n`.

Example: ₹5,00,000 at 9% for 60 months gives an EMI of about ₹10,378.

## How it works

1. `App` keeps the three inputs in state as strings, which is what lets a field be truly empty.
2. On every render, `num()` converts each string to a non-negative number, and `calculate()` in `emi.js` returns the EMI and total payment.
3. Interest (`total − principal`) and the donut's principal share (`principal / total × 100`) are derived from those values. They are not stored in state, because they can always be recalculated.
4. `Slider` receives `value` and `onChange` as props, so the number box and the slider always show the same value.
5. The Clear button sets all three states back to empty strings.

## Project structure

```
emiCalculator/
└── src/
    ├── App.jsx      # state, layout, Clear button, colour key
    ├── Slider.jsx   # reusable number input with a slider
    ├── Charts.jsx   # donut chart
    ├── emi.js       # EMI calculation and currency formatting
    ├── index.css    # Tailwind import and --share property
    └── main.jsx     # entry point
```

## Design decisions

- **Derived values are not state.** EMI, total, interest and share are calculated from the inputs, so there is one source of truth.
- **One reusable `Slider` component** used three times with different props.
- **Calculation separated from UI.** `emi.js` is plain JavaScript with no React.
- **Inputs stored as strings.** This allows empty fields, with `num()` handling the conversion safely.

## Edge cases handled

- Empty fields show ₹0 and a grey donut instead of `NaN`
- 0% interest uses a separate formula to avoid dividing by zero
- Negative values are clamped to 0
- Extreme values that would produce `Infinity` return 0
- Long numbers wrap instead of breaking the layout, and the donut shows a compact form such as ₹1.5Cr
- A typed value above the slider's default maximum still works, because the slider's range extends to it

## Challenges and what I learned

- **Smooth donut animation:** CSS cannot animate a gradient on its own, so I registered `--share` with `@property` and transitioned that.
- **Layout breaking with big numbers:** grid items need `min-w-0` to shrink, and text needs to wrap.
- **Props vs state:** state lives in `App`, children receive values as props and report changes through `onChange`.
- **Deployment:** the app lives in a subfolder, so Vercel's Root Directory had to be set to `emiCalculator`.

## Run locally

```bash
git clone https://github.com/Satyamace/EMI-Calculator.git
cd EMI-Calculator/emiCalculator
npm install
npm run dev
```

Open the local link shown in the terminal, usually `http://localhost:5173`.

## Future improvements

- Year-by-year repayment schedule
- Option to enter tenure in years
- Compare two loans side by side
- Unit tests for `calculate()`

## Author

Satyam Kumar Trivedi ([@Satyamace](https://github.com/Satyamace))
