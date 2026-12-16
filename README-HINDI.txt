THE KING'S CAFE – WEBSITE SETUP

ZIP me customer ordering page, admin page, existing pizza menu, topping list aur live menu storage function diya gaya hai.

LIVE WEBSITE BANANE KE STEPS:
1. ZIP extract karein.
2. GitHub par ek nayi repository banakar is folder ki sabhi files upload karein.
3. Netlify me Add new site > Import from Git choose karke GitHub repository connect karein.
4. Netlify dashboard > Site configuration > Environment variables me ADMIN_PASSWORD naam ka variable add karein aur value me apna strong password rakhein.
5. Deploy / redeploy hone dein. Netlify function aur Blobs live menu store karenge.
6. Customer link: aapki Netlify site ka URL
7. Admin link: aapki Netlify site ka URL + /admin.html
8. Admin page par ADMIN_PASSWORD se login karke Pizza, Burger, Sandwich, Momos, Starters aur Drinks me item add/edit/delete karein. Pizza toppings aur WhatsApp number bhi manage kar sakte hain.

DHYAN DEIN:
- Functions ke liye GitHub se Netlify deploy karein; sirf static drag-and-drop deploy se admin sync feature kaam nahi karega.
- Admin password customers ko na batayein.
- WhatsApp number pehle se 919151379046 set hai.
- Pehle se diye gaye pizza prices (7, 9, 12 inch) aur toppings loaded hain. Duplicate Cheese Overload hata diya gaya hai.
- Customer ka order WhatsApp par ready message ke roop me khulega; customer ko WhatsApp me Send dabana hoga.
- Admin me save kiye gaye changes sabhi customers ko live menu me dikhne chahiye.
