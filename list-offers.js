async function test() {
  const url = 'http://localhost:3001/api/offers/public';
  try {
    const res = await fetch(url);
    const data = await res.json();
    console.log('Public Offers:', JSON.stringify(data));
  } catch (e) {
    console.log('Error:', e.message);
  }
}
test();
