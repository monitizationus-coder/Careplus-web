# CarePlus Web

## Install as a PC app

Installation needs HTTPS hosting, such as GitHub Pages; `file://` pages cannot install a PWA. Open the hosted page in Chrome on the PC, then use the **Install CarePlus App** button or the address-bar install icon. The app opens in a standalone window. Use the same email and password as the phone app.

Ali Welfare Trust Hospital accounts ka web version. Mobile app (CarePlus Android)
aur ye web app ek hi cloud data use karte hain (Firebase): entry add/edit/delete
dono taraf sync hota hai.

## Istemal

1. Website kholen aur apne email/password se **Login** karen
   (wohi jo mobile app ke Settings -> Cloud Sync me lagta hai).
2. Dashboard, entries, departments aur reports yahan bhi milenge.
3. Mobile par entry dalen to yahan Sync dabane par nazar aayegi, aur yahan
   dali entry mobile par sync ho jayegi.

## Security

- Data Firebase Firestore me hai; security rules ki wajah se sirf login wala
  owner apna data parh/likh sakta hai.
- Password kisi ko na bhejen. Haftawar encrypted backup mobile app se phir
  bhi lete rahen.
