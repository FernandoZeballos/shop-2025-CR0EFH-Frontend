async function test() {
  const url = 'http://localhost:3001/api/products?limit=100';
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log('All Products:', JSON.stringify(data.products.map(p => ({
      id: p.id,
      title: p.title,
      category: p.category
    }))));
  } catch (e) {
    console.log('Error:', e.message);
  }
}
test();
