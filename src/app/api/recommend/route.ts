import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { items } = await req.json();

    if (!items || !Array.isArray(items)) {
      return NextResponse.json({ error: 'Invalid items provided' }, { status: 400 });
    }

    const recommendations = items.map((item: any, index: number) => {
      const products = Array.from({ length: 3 }).map((_, i) => {
        const variation = (Math.random() * 0.4) - 0.2;
        const price = Math.round(item.estimatedPrice * (1 + variation) / 1000) * 1000;
        
        return {
          id: `prod-${index}-${i}`,
          title: `[Mock] ${item.color} ${item.style} ${item.type} ${i + 1}`,
          image: `/${(index * 3) + i + 1}.jpg`,
          price: price,
          link: '#',
          mallName: i % 2 === 0 ? 'Naver Shopping' : 'Brand Store'
        };
      });

      return {
        itemType: item.type,
        color: item.color,
        style: item.style,
        budget: item.estimatedPrice,
        products: products
      };
    });

    return NextResponse.json({ recommendations });
  } catch (error) {
    console.error('Error in recommend API:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
