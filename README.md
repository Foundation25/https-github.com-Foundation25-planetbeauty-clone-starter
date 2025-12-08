# Planet Beauty Clone Starter

A modern, responsive e-commerce starter template for a beauty products store, built with Next.js 14, React, TypeScript, and Tailwind CSS.

## Features

- ✨ Modern, clean UI design
- 📱 Fully responsive layout
- 🎨 Tailwind CSS for styling
- ⚡ Next.js 14 with App Router
- 🔍 TypeScript for type safety
- 🛍️ Product showcase components
- 🎯 Easy to customize and extend

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** React 18
- **Package Manager:** npm/yarn/pnpm

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Foundation25/planetbeauty-clone-starter.git
cd planetbeauty-clone-starter
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Project Structure

```
planetbeauty-clone-starter/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Footer component
│   ├── Hero.tsx           # Hero section
│   ├── ProductCard.tsx    # Product card component
│   └── ProductGrid.tsx    # Product grid layout
├── lib/                   # Utility functions and data
│   ├── products.ts        # Sample product data
│   └── utils.ts           # Helper functions
├── public/                # Static assets
└── package.json           # Project dependencies
```

## Customization

### Adding Products

Edit the `lib/products.ts` file to add or modify products:

```typescript
{
  id: 1,
  name: 'Product Name',
  brand: 'Brand Name',
  price: 29.99,
  image: 'image-url',
  rating: 5,
  category: 'Category',
  description: 'Product description'
}
```

### Styling

The project uses Tailwind CSS. Customize the theme in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Add your custom colors
      }
    }
  }
}
```

### Components

All components are located in the `components/` directory and can be easily customized or extended.

## Building for Production

Build the application for production:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm start
# or
yarn start
# or
pnpm start
```

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Foundation25/planetbeauty-clone-starter)

You can also deploy to:
- Netlify
- AWS Amplify
- Digital Ocean
- Any platform that supports Next.js

## Features to Add

Here are some ideas to extend this starter:

- [ ] Shopping cart functionality
- [ ] Product detail pages
- [ ] User authentication
- [ ] Checkout process
- [ ] Product search and filters
- [ ] Category pages
- [ ] Product reviews
- [ ] Wishlist functionality
- [ ] Backend API integration
- [ ] Payment integration (Stripe, PayPal)
- [ ] Admin dashboard

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please open an issue in the GitHub repository.

---

Built with ❤️ using Next.js and Tailwind CSS
