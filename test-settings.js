async function test() {
  const url = 'http://localhost:3001/api/settings';
  try {
    const res = await fetch(url);
    console.log('Status:', res.status);
    const data = await res.json();
    console.log('Settings:', JSON.stringify(data));
  } catch (e) {
    console.log('Error:', e.message);
  }
}
test();
