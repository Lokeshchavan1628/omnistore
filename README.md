# OmniStore — Modern E-Commerce & SaaS Marketplace

A responsive marketplace interface built with React and Vite as part of the **SkillMe React Development Internship**.

**Current milestone:** Week 1 — Product Grid with Components and Props

## Project Overview

OmniStore displays a collection of 10 products across electronics, fashion, accessories and lifestyle categories. This first milestone focuses on building reusable components, passing data through props and creating a responsive layout with plain CSS.

> **Note:** This is an educational project. All product prices are sample values, and no products are actually for sale.

## Features

- Responsive product grid with 4, 3, 2 and 1 column layouts
- Reusable `Header`, `ProductCard`, `ProductGrid` and `Footer` components
- Product data managed in a local JavaScript array
- Component communication using props
- Prices formatted in Indian Rupees (INR)
- Lazy image loading with a fallback for broken images
- Indigo design system built with CSS variables
- Shopping cart icon with a fixed count of 0
- Dynamic product count and copyright year
- Custom SVG favicon and page metadata

## Technology Stack

- React
- Vite
- JavaScript (ES6+) and JSX
- CSS3
- ESLint
- Git

## Project Structure

```text
.
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductGrid.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
└── index.html
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (a current LTS release) with npm
- Git

### Installation

1. Clone or download the project, then open a terminal in the project folder.

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Testing

- `npm run lint` completed with no reported errors
- `npm run build` completed successfully
- Rendering verified in a desktop browser

## Learning Outcomes

- Breaking a user interface into reusable React components
- Passing data between components with props
- Rendering lists with `map()` and unique keys
- Handling empty data and image loading errors
- Building responsive layouts with CSS Grid and media queries
- Organising design values with CSS variables

## Future Roadmap

The following features are planned and not yet implemented.

- [ ] **Week 2:** Shopping cart and search using React state
- [ ] **Week 3:** API integration, product details and routing
- [ ] **Week 4:** Global cart context, checkout and deployment

## Image Credits

Product images are loaded from the [DummyJSON](https://dummyjson.com/) CDN.