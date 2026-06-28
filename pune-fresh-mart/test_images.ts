import https from 'https';
https.get('https://loremflickr.com/400/300/mango', (res) => {
  console.log('loremflickr:', res.statusCode);
});
