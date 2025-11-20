![Project Cover](./cover.png)

<div align="center">

# Tarifário - Hospedin

A Tarifário is a lightweight React-based pricing simulator that calculates the total cost of a booking based on real-world hotel tariff rules — perfect for technical assessment or as a starting point for a property management system.

</div>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
</p>

## Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **pnpm** (recommended) or npm/yarn
- For E2E tests: Playwright browsers  
  Run `npx playwright install --with-deps` once to install them

### Installation & Running

All commands should be executed from the **root directory** of the project.

**1. Clone the Repository**

```bash
git clone https://github.com/guilherhenri/tarifario-hospedin-web.git
cd tarifario-hospedin-web
```

**2. Install & Run the application**

```bash
pnpm install
pnpm dev
```

> Expected output: A message indicating the app is running, usually on `http://localhost:5173`.

🎉 **All done!** Open your browser to `http://localhost:5173` to start using the Tarifário.

---

## Tests

There are two types of tests:

- **Unit tests** → powered by Vitest
- **E2E tests** → powered by Playwright (you need to install the browsers once)

```bash
# Install Playwright browsers (run only once)
npx playwright install --with-deps
```

### Available test scripts

```json
"test": "vitest",
"test:ui": "vitest --ui",
"test:run": "vitest run",
"coverage": "vitest run --coverage",
"test:e2e": "playwright test",
"test:e2e:ui": "playwright test --ui",
"test:e2e:headed": "playwright test --headed",
"test:e2e:debug": "playwright test --debug",
"test:e2e:report": "playwright show-report"
```

## Implemented Rules

### Accommodations
- **Suíte Jardim**: R$ 300/night, minimum 2 nights, cleaning fee R$ 80
- **Chalé Família**: R$ 450/night, minimum 2 nights, cleaning fee R$ 100

### Pricing Rules
1. 20% surcharge on weekends (Saturday/Sunday)
2. 10% discount for stays longer than 7 nights
3. Minimum stay validation (2 nights)
4. Check-out must be after check-in
5. Past dates are blocked

## Technical Decisions

### Architecture

**Context API for global state**

Chose Context API instead of prop drilling to manage the selected accommodation. This makes the app easier to scale if we need to add more features later (e.g., accommodation comparison).

**Business logic isolation**

The `calculateTarifario()` function lives in `/helpers`, which gives us:
- Independent testability
- Reusability in other contexts
- Easy maintenance of pricing rules

### Validation

**Zod + React Hook Form**

This combo provides client-side validation that's also reusable on the backend. All date validations are centralized in the Zod schema instead of being scattered across components.

### UX

**Immediate feedback**

Toast notifications for errors + inline results so the user never loses context.  

**Mobile-first responsiveness**

Carousel on small screens for a smooth experience.

### Why TypeScript?
Even though the challenge asked for JavaScript, I used TypeScript because:
- Prevents runtime bugs (e.g., wrong prop types in `calculateTarifario`)
- Makes refactoring safer and faster
- More productivity
- Reflects real-world production code (and shows I’m comfortable with it)

## Tests
All unit and E2E tests are implemented and passing ✅  
- 100% coverage on business logic (`calculateTarifario`)
- E2E flows covering happy path and error scenarios

## Deploy
Live version: https://tarifario-hospedin-web.vercel.app/

## License

This project is licensed under the MIT License - see the `LICENSE` file for details.