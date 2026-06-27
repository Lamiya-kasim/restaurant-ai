require('dotenv/config')
const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

async function main() {
  const items = [
    { name: 'Margherita Pizza', description: 'Classic tomato, mozzarella & fresh basil', price: 12.99, category: 'Pizza', isRecommended: true },
    { name: 'Pepperoni Pizza', description: 'Loaded with premium pepperoni slices', price: 14.99, category: 'Pizza', isRecommended: false },
    { name: 'BBQ Chicken Burger', description: 'Juicy chicken, smoky BBQ sauce, coleslaw', price: 11.99, category: 'Burgers', isRecommended: true },
    { name: 'Classic Cheeseburger', description: 'Beef patty, cheddar, lettuce, tomato', price: 10.99, category: 'Burgers', isRecommended: false },
    { name: 'Caesar Salad', description: 'Romaine, parmesan, croutons, Caesar dressing', price: 9.49, category: 'Salads', isRecommended: true },
    { name: 'Greek Salad', description: 'Feta, olives, cucumber, cherry tomatoes', price: 8.99, category: 'Salads', isRecommended: false },
    { name: 'Spaghetti Carbonara', description: 'Creamy egg sauce, pancetta, parmesan', price: 13.99, category: 'Pasta', isRecommended: true },
    { name: 'Penne Arrabiata', description: 'Spicy tomato sauce, garlic, chili flakes', price: 11.49, category: 'Pasta', isRecommended: false },
    { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with molten center', price: 6.99, category: 'Desserts', isRecommended: true },
    { name: 'Fresh Lemonade', description: 'Squeezed lemons, mint, sparkling water', price: 3.99, category: 'Drinks', isRecommended: false },
  ]

  for (const item of items) {
    await prisma.menuItem.create({ data: item })
  }

  console.log('✅ Menu seeded successfully!')
}

main().catch(console.error).finally(() => prisma.$disconnect())