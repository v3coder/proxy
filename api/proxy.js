export default async function handler(req, res) {
  // অন্য যেকোনো ওয়েবসাইট থেকে এই প্রক্সি ব্যবহারের অনুমতি দেওয়া (CORS)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // ব্রাউজার যদি প্রি-ফ্লাইট চেক (OPTIONS) পাঠায়
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { url } = req.query;

  if (!url) {
    return res.status(400).send('Error: Missing "url" parameter');
  }

  try {
    // টার্গেট URL থেকে ডাটা নিয়ে আসা
    const response = await fetch(decodeURIComponent(url));
    const data = await response.text();

    // ডাটা রিটার্ন করা
    res.status(200).send(data);
  } catch (error) {
    res.status(500).send('Error fetching the URL');
  }
}
