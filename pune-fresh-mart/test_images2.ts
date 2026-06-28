import https from 'https';
const keywords = ['cooking,oil', 'toothpaste', 'soap'];
for (const kw of keywords) {
  https.get(`https://loremflickr.com/400/300/${kw}/all`, (res) => {
    console.log(kw, res.statusCode, res.headers.location);
  });
}
