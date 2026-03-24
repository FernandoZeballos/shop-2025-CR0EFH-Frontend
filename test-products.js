async function test() {
  const url = 'http://localhost:3001/api/products';
  try {
    const res = await fetch(url);
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Products count:', data.products?.length);
  } catch (e) {
    console.log('Error:', e.message);
  }
}
test();
