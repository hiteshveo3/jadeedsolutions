/* What the Sports Garments guide shows and says (watched and timed 22 Dec 2026). The film is spoken in Urdu;
   `said` is its English captions, word for word, with the second each one starts. The player, the six steps
   and the English transcript on /our-approach all read from here. */
export const GUIDE = {
  title: "How Sports Garments runs its online store from a phone",
  about: "The guide Jadeed Solutions recorded for the owner of Sports Garments: install the WooCommerce app, sign in, manage orders and products, and turn on alerts.",
  src: "/our-approach/Sports-Garments-app-guide-phone-1080p.mp4",
  poster: "/our-approach/sports-garments-poster-app.webp",
  seconds: 138,
};

export type Step = { tab: string; title: string; copy: string; from: number; said: [number, string][] };

export const steps: Step[] = [
  {
    tab: "Install", title: "Install the app", from: 0,
    copy: "The guide starts where the owner starts: finding the WooCommerce app and installing it on their phone.",
    said: [[0, "First, download the WooCommerce app."], [4, "I’ve already installed it."]],
  },
  {
    tab: "Sign in", title: "Sign in to the store", from: 8,
    copy: "Type the store’s address, then the username. We send the password separately, so it is never shown in the film.",
    said: [
      [8, "Tap here, then tap “Log in with site address” at the bottom."], [13, "Now type your website’s name."],
      [18.5, "Type sportsgarments.pk and tap Continue."], [23.5, "It takes a second, then we log in."],
      [28, "Type your username, spelt exactly right."], [33, "I’ll send you the password. Enter that one."], [38, "That’s it. I’ve set the app up for you in the simplest way."],
    ],
  },
  {
    tab: "Store", title: "See the store at a glance", from: 42.3,
    copy: "The first screen shows the day’s sales, paid orders and visitors. The rest is one tap away.",
    said: [
      [45, "There’s another login too, but you won’t need it."],
      [49, "Everything you need to manage is here."], [53, "The website’s data is stored on Hostinger."],
      [58, "When I started this, I told you that it stays with me."], [66, "If you ever want to move it to your side, you can take that login too."],
      [74, "Right now I’m not doing this kind of work."], [80, "I don’t build WordPress or WooCommerce sites any more, but I did this for you."],
      [87, "If you need any small changes, I’ll make them for you."],
    ],
  },
  {
    tab: "Orders", title: "Manage the orders", from: 94,
    copy: "Every order is listed with its date, total and status. The owner can filter the list or create an order by hand.",
    said: [[94, "You can manage your orders from here."], [99, "You can even create orders and add products yourself."], [103, "Explore it a little and you’ll understand all of it."]],
  },
  {
    tab: "Products", title: "Add and edit products", from: 109,
    copy: "Everything the store sells is here with its price and stock. Add a new one, change one or check one.",
    said: [[109, "It isn’t hard. These are the products you already added."], [113, "Add them, edit them and check them here."]],
  },
  {
    tab: "Alerts", title: "Turn on the alerts", from: 117.5,
    copy: "The last job is in Settings: turn every notification on, so the phone tells the owner about each new order.",
    said: [
      [117.5, "YouTube has videos for anything else. Now open Settings."], [123, "Go to Notifications and turn them all on, so every new order reaches you."],
      [130, "If you have any questions, just ask me."], [134, "I’ve shown you the simplest way."],
    ],
  },
];

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
