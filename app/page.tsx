"use client";
import { useState } from "react";
import Comments from "./components/Comments";
import { POSTS } from "./lib/posts";

type EntryType = "instant" | "sweepstakes";

interface Listing {
  id: number;
  title: string;
  type: EntryType;
  prizes: string;
  frequency: "Enter Daily" | "Enter Once" | "Enter Weekly" | "Enter Monthly";
  ends: string; // YYYY-MM-DD
  url: string;
  hot?: boolean;
  added: string; // YYYY-MM-DD — NEW badge shows when added within the last 3 days
}

// Listings verified January 1, 2027. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
const SWEEPSTAKES: Listing[] = [
// Listings verified January 1, 2027. Update this list regularly —
// remove ended sweepstakes and add new ones by editing this file and redeploying.
  // ---- Instant Win Games ----

  {
    id: 1151,
    title: "Microsoft Rewards \u201cPrize Drop\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "Grand: $1,000,000 Cash + 2 First Prizes: $175,000 Toward a Mercedes-Benz Each, Plus Instant Win Prizes (Total Prize Pool $2,000,000; Free Microsoft Rewards Membership Required, Bonus Entries for Daily Bing Searches); 50 US + DC + PR, 18+/Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://aka.ms/win-Signup",
    hot: true,
    added: "2027-01-01",
  },

  {
    id: 1152,
    title: "FlavCity \u201cBattle of the Jellies\u201d Instant Win Game + Sweepstakes",
    type: "instant",
    prizes: "950 Instant Prizes: 250 \u00d7 $10 Walmart Digital Gift Card, 200 Enamel Pin Pairs, 250 Trucker Hats, 250 Shaker Bottles + Grand: $1,000 Walmart Gift Card, 12 FlavCity Protein Bags + Jelly Roll Autographed Item (ARV $1,385) and 10 \u00d7 $100 Walmart Gift Card (Total ARV $9,210; One Game Play per Person); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-03-15",
    url: "https://www.flavcityjellybattle.com/home",
    added: "2027-01-01",
  },

  {
    id: 1138,
    title: "Steamy Kitchen \u201c$10 PayPal Christmas Day Special\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Instant Winners: $10 PayPal Cash Each (Total $50; Spin the Prize Wheel Once Daily); US + Canada, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-26",
    url: "https://steamykitchen.com/256090-10-paypal-christmas-day-special-instant-win.html",
    added: "2026-12-30",
  },

  {
    id: 1051,
    title: "Steamy Kitchen \u201c$10 PayPal Holiday Magic\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Instant Winners: $10 PayPal Cash Each (Total $50; Spin the Prize Wheel Once Daily, Bonus Spins for Referrals/Bonus Question); US + Canada, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-19",
    url: "https://steamykitchen.com/256066-10-paypal-holiday-magic-instant-win.html",
    added: "2026-12-25",
  },

  {
    id: 1038,
    title: "Miller Lite Football 2026 Instant Win Game + Sweepstakes",
    type: "instant",
    prizes: "1,000 Instant Winners: $25 Venmo Payment Each + National Grand: Trip for 2 to a 2027/28 Regular-Season NFL Game \u2014 Airfare, 2 Hotel Nights, 2 Tickets + $250 Spending Money (ARV $3,067; Keyword Ticket Drawings Closed Nov 1 \u2014 Leave Keyword Blank for National Prizes); 50 US + DC Excl. ME, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.millerlitefootball.com/",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1022,
    title: "Coca-Cola 2026 Holiday Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "82,094 Instant Prizes: 70,000 \u00d7 Free 20 oz Coke Coupon, 10,000 \u00d7 Two AMC Black Tickets ($21), 1,840 \u00d7 $20 Disney Store Gift Card, 75 \u00d7 $25 and 7 \u00d7 $100 Coke Store Prepaid Cards, Mugs/Ornaments/Cards + Grand: 5-Day/4-Night Fairbanks, Alaska Trip for 2 \u2014 Flights, Hotel, Rental Car, Northern Lights/Chena Hot Springs + Snowmobile Tours (ARV $4,650); 50 US + DC, 13+ (Free Coca-Cola Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.coca-cola.com/us/en/offerings/holiday-sweeps",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1023,
    title: "Wonka Golden Ticket Sweepstakes",
    type: "instant",
    prizes: "Daily Instant Win: 4 \u00d7 Golden Ticket Experience Trip + 1,440 \u00d7 Wonka Factory Bundle Tote (ARV $55 Each) + Final Drawing: 1 More Trip \u2014 4 Days/3 Nights Las Vegas for Winner + up to 3 Guests, Airfare, 2 Hotel Rooms, 4 VIP Netflix House Tickets + $1,000 Check (ARV $9,000 Each; Total ARV $124,200; Claim Instant Wins in Same Session or Forfeited); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-07-31",
    url: "https://www.wonka.com/us/en/xp/golden-ticket/",
    hot: true,
    added: "2026-12-23",
  },


  {
    id: 1009,
    title: "CAFFPACK Rewards Instant Win Sweepstakes",
    type: "instant",
    prizes: "Instant-Win Crate Every Play: 10%\u201325% Off 5-Pack Codes, 50 \u00d7 FREE CaffPack 5-Pack ($35.95 Each), 10 \u00d7 Grand Theft Auto VI Digital Code ($79.99 Each) + 2 Xbox Series X Drawings ($799.99 Each); US Excl. FL/NY/DC, 18+ (Free Entry Option)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://crate.caffpack.com/",
    added: "2026-12-22",
  },

  {
    id: 1010,
    title: "Glen Moray \u201cClassic Round on Us\u201d Instant Win Promotion",
    type: "instant",
    prizes: "100 Instant Winners: $100 Gift Card Toward a Round of Golf Each (Total ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-06-30",
    url: "https://www.glenmoraygolf.com",
    added: "2026-12-22",
  },

  {
    id: 1011,
    title: "Cardbit \u201cDaily Spinner\u201d Instant Win Game",
    type: "instant",
    prizes: "Daily Spin per Unlocked Tier (6 Tiers): Trading-Card Prizes up to $100 Max ARV per Tier (Total Card-Prize Cap $4,900) or Sparks/XP; 50 US + DC, 18+ (19 NE, 21 MS; Free Account Required)",
    frequency: "Enter Daily",
    ends: "2027-06-27",
    url: "https://cardbit.com",
    added: "2026-12-22",
  },

  {
    id: 997,
    title: "Tostitos \u201cSuper Bowl Tickets for Life\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "10,001 Winners: Grand: 2 Super Bowl Tickets Every Year for Life Starting Super Bowl LXII in 2028 (ARV $1,000,000) OR $150,000 Cash Alternative + 10,000 \u00d7 $40 NFLShop.com eGift Cards via Platinum Codes in Specially Marked Bags (Total ARV $1,040,000; Free Mail-In AMOE Available, Travel Not Included); 48 Contiguous US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-05-04",
    url: "https://www.us-joy.com/tostitosbiggameticketsforlife",
    hot: true,
    added: "2026-12-21",
  },





  {
    id: 125,
    title: "Smirnoff “Assemble Your Night” Instant Win Game",
    type: "instant",
    prizes: "1,810 Winners: 1,800 × $20 Fandango Promo Codes for Marvel Studios’ Avengers: Doomsday + 10 Avengers Cocktail Kits ($90 Each; Total ARV $36,900); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2027-01-31",
    url: "https://www.spiritspromos.com/smirnoff/assemble-your-night-sweeps/en/IH6807/submission/form",
    hot: true,
    added: "2026-10-14",
  },

















  {
    id: 216,
    title: "Margaritaville Vacation Club “Vacation a Day” Instant Win Game",
    type: "instant",
    prizes: "181 Winners: Grand: Choice of 7-Night Margaritaville at Sea Islander Cruise for 2 + $2,500 Airfare Voucher (ARV up to $5,499) OR 7-Night Resort Stay for 4 + $2,500 Airfare Voucher (ARV up to $8,623) + 180 Daily Prizes: 2-Night Studio-Suite Stays (ARV $973–$1,505 Each); US, 28+",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://finsup.margaritavillevacationclub.com/sweepstakes-2026",
    hot: true,
    added: "2026-10-20",
  },















  {
    id: 286,
    title: "Skrewball Peanut Butter Whiskey \u201cCollege Tailgate Tour\u201d Instant Win Game",
    type: "instant",
    prizes: "Grand: Las Vegas Trip for 2 \u2014 Airfare, 2 Hotel Nights, Event Tickets or $3,000 Ticket Gift Card (ARV $6,000; Travel Jan 24\u201326, 2027) + 20 Instant-Win Skrewball Hats ($15 Each; Total ARV $6,300); 50 US + DC, 21+ (Valid Photo ID)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://www.skrewballwhiskey.com/en/collegetailgatetour",
    added: "2026-10-25",
  },


  {
    id: 297,
    title: "Miller Lite \u201cFootball 2026\u201d Instant Win Game",
    type: "instant",
    prizes: "1,001 Winners: (1,000) $25 Venmo Payments (ARV $25 Each) + National Grand: Trip for 2 to a 2027/28 Regular-Season NFL Game \u2014 Round-Trip Airfare, 2 Hotel Nights, 2 Game Tickets + $250 Spending Money (ARV $3,067); 21+, US (National Entry Excl. ME; Keyword Prizes State-Specific)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.millerlite.com/football",
    hot: true,
    added: "2026-10-26",
  },



  {
    id: 343,
    title: "Club Wyndham \u201cWander Your Way\u201d Instant Win Game",
    type: "instant",
    prizes: "1,500 Instant Winners: $10 Travel Credit Each (250 Per Monthly Period) + 6 Monthly Prizes: Wyndham Rewards Points + Travel Credit (ARV $975\u2013$31,200 Each) + Grand: 7-Night Stay at Wyndham Grand Crete Mirabello Bay, Wyndham Grand Athens, or Zeus Eleva Ajul + $2,000 Airfare Voucher (ARV $2,658\u2013$4,688; Total ARV $81,113); 50 US + DC, 28+",
    frequency: "Enter Monthly",
    ends: "2027-04-30",
    url: "https://getaways.clubwyndham.com/sweepstakes-2027/instant-win",
    hot: true,
    added: "2026-10-30",
  },


  {
    id: 345,
    title: "Green Bay Packers \u201cGet in the Game\u201d Instant Win Promotion",
    type: "instant",
    prizes: "42 Instant Winners: 15 Pairs Lambeau Field Classic Stadium Tour Passes (ARV $46/Pair), 15 Pairs Packers Hall of Fame Tour Passes (ARV $40/Pair), 12 \u00d7 $25 Packers Pro Shop Gift Cards + 12 Monthly Drawing Grand Prizes: 1-Night Oneida Casino Hotel Stay + $50 Free Play + $25 Dining Credit (ARV $325 Each; Total ARV $5,490); 50 US (Excl. NY, NJ, FL), 21+",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://web.witcontests.com/packers/giveaway/slots/get-in-the-game-261001",
    added: "2026-10-30",
  },

  {
    id: 346,
    title: "CrunchLabs \u201cBuild Box Platinum Ticket\u201d Instant Win Game",
    type: "instant",
    prizes: "12 Grand Prizes (1 Per Month): 3-Day/2-Night Trip for Winner + 3 Guests to CrunchLabs in Sunnyvale, CA with Mark Rober \u2014 Round-Trip Coach Airfare for 4, Hotel + Ground Transport (ARV ~$4,500 Each); 50 US + DC, 18+ (Free Mail-in Game-Piece Requests Available)",
    frequency: "Enter Monthly",
    ends: "2027-05-31",
    url: "https://www.crunchlabs.com/pages/sweepstakes",
    added: "2026-10-30",
  },



  {
    id: 365,
    title: "Deschutes Brewery \u201cTry One on Us\u201d Instant Win Promotion",
    type: "instant",
    prizes: "Up to 240 Winners: $8 via PayPal or Venmo Each (Total ARV $1,920); 21+ (AL, AR, AZ, HI, IN, KY, LA, MO, NC, OR, PA, TN, TX, UT, VA, WV Only; Valid Government Photo ID; PayPal/Venmo Account Required)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://iframe-mdm.deschutesbrewery.com/dbfboffer/",
    added: "2026-11-01",
  },


  {
    id: 367,
    title: "SaverLife \u201cScratch and Save\u201d 2026 Instant Win Game",
    type: "instant",
    prizes: "14,352 Instant Winners: $5 Payment Each via PayPal/ACH/Venmo (Total ARV $71,760); 50 US + DC, 18+ (Free SaverLife Membership; Up to 3 Game Plays/Week; Limit 1 Prize/Person)",
    frequency: "Enter Weekly",
    ends: "2027-01-05",
    url: "https://app.saverlife.org/scratchandsaveamoe20",
    added: "2026-11-01",
  },


  {
    id: 381,
    title: "Coca-Cola “2026 Holiday” Instant Win Game",
    type: "instant",
    prizes: "82,094 Prizes: Grand: 5-Day/4-Night Fairbanks, Alaska Trip for 2 (ARV $4,650) + Instant: 7 \u00d7 $100 Coke Store Prepaid Cards, 75 \u00d7 $25 Coke Store Prepaid Cards, 1,840 \u00d7 $20 Disney Store Gift Cards, 10,000 AMC Black Ticket Pairs ($21 Each), 70,000 \u00d7 20 oz Coke Digital Coupons + Merch (Total Instant Pool 80,000+); 50 US + DC, 18+ (Free Coca-Cola Account)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.coca-cola.com",
    hot: true,
    added: "2026-11-03",
  },


  {
    id: 392,
    title: "poppi \u201cShirley Vibes\u201d Instant Win Game",
    type: "instant",
    prizes: "135 Winners: 9 \u00d7 $1,000 Digital Gift Cards (One Each Friday) + 126 \u00d7 $100 Digital Gift Cards (Two Per Day; Total ARV $21,600); US + DC, 18+ (19+ AL, NE; Receipt or Product-Photo Upload, or Free Mail-in Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://poppishirleyvibes.com",
    added: "2026-11-04",
  },


  {
    id: 400,
    title: "Respawn \u00d7 Marvel Rivals Gaming Sweepstakes & Instant Win",
    type: "instant",
    prizes: "15,151 Winners: Grand: Razer Blade 16 Gaming Setup \u2014 Laptop, Chair, Mouse, Keyboard, Headset + Controller (ARV $5,249.94) + 60 Weekly Razer Gear Prizes ($160\u2013$400 Each) + 90 Luna Snow Packs ($50 Each) + 15,000 Instant: Marvel Rivals Game Skin (12,000) or Custom Emote (3,000) Digital Codes ($5 Each; Total ARV $99,349.94); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.respawnbyrazer.com/marvelrivals/enter",
    hot: true,
    added: "2026-11-05",
  },

  {
    id: 401,
    title: "Nick the Greek \u201cDemigod Experience\u201d Instant Win Game",
    type: "instant",
    prizes: "44,001 Winners: Grand: Round-Trip Coach Airfare for 2 to Athens, Greece (ARV $5,000) + 44,000 Instant: Food/Discount Prizes \u2014 21,000 \u00d7 $5 Off Entr\u00e9e, 10,000 \u00d7 Side of Fries, 5,000 \u00d7 Spanakopita, 5,000 \u00d7 Baklava, 1,000 \u00d7 Plain Froyo, 1,000 \u00d7 Gyro, 1,000 \u00d7 Bowl (Total ARV $239,200); AZ, CA, KS, MO, NV, TN, TX, UT Only, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://web.witcontests.com/nickthegreek/giveaway/spin/every-hero-needs-a-gyro-260929",
    added: "2026-11-05",
  },










  {
    id: 427,
    title: "Microsoft Rewards \u201cPrize Drop\u201d Instant Win Game",
    type: "instant",
    prizes: "3,321 Instant Winners: 100 \u00d7 ROG Xbox Ally ($600), 225 \u00d7 Xbox Game Pass 1-Year ($180), 90 \u00d7 Dyson V8 Vacuums ($300), 100 \u00d7 Sonos Era 100 Speakers ($190), 241 \u00d7 AirPods Pro 3 ($250), 105 \u00d7 Oura Ring 5 ($400), 55 \u00d7 Samsung 75\u201d TVs ($800), 45 \u00d7 Galaxy Z Fold 8 ($2,100), 750 \u00d7 $100 + 1,500 \u00d7 $50 MS/Xbox Gift Cards + More (Total Instant-Win ARV $650,000); 50 US + DC + PR, Age of Majority (Free Microsoft Rewards Membership; 1 Chance/Day via Bing Search)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://aka.ms/win-Promo",
    hot: true,
    added: "2026-11-07",
  },







  {
    id: 444,
    title: "Sudocrem \u201cAnd Win\u201d Instant Win Game",
    type: "instant",
    prizes: "Baby Gear incl. Wonderfold Stroller Wagon ($899.99), Thule Stroller ($499), Baby Brezza Appliances + 130 \u00d7 $25 Amazon Gift Cards + 24 \u00d7 Year\u2019s Supply of Sudocrem (Total ARV $20,009.86); US, 18+",
    frequency: "Enter Once",
    ends: "2027-04-15",
    url: "https://sudocremwin.com",
    added: "2026-11-08",
  },


  {
    id: 446,
    title: "Prudential \u201cRock the Championship\u201d Instant Win + Sweepstakes",
    type: "instant",
    prizes: "21 Winners: Grand Prize \u2014 2 Tickets to the College Football Playoff National Championship in Las Vegas + $1,000 Check (ARV $3,200) + 20 \u00d7 Prudential Prize Packs ($200 Each; Total ARV $7,200); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-02",
    url: "https://rockthechampionship.com",
    added: "2026-11-08",
  },


  {
    id: 459,
    title: "Dos Equis \u201cPhoenix Suns\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "50 Instant Winners: $50 Phoenix Suns Team Shop E-Gift Card Each (Total Instant ARV $2,500) + Grand Drawing: 10 Winners \u00d7 2 Tickets to a Phoenix Suns 2026/27 Regular-Season Home Game (ARV $150 Each; Total ARV $4,000); Arizona Only, 21+",
    frequency: "Enter Daily",
    ends: "2027-04-11",
    url: "https://DosEquis.com/phoenixsuns",
    added: "2026-11-09",
  },


  {
    id: 461,
    title: "L.O.L. Surprise Music Festival Sweepstakes & Instant Win",
    type: "instant",
    prizes: "5 Grand: Concert Trip for 4 (ARV $25,000 Each) + 2 VIP Birthday Experiences for up to 10 (ARV $20,000 Each) + ~522,450 Instant: $100/$20/$10 MGA Shop Vouchers, Big Surprise Party Sets, Plush Toys + More (Total ARV $956,250); 50 US + DC, 18+ (Enter by Game-Piece Code from Marked Product or Free Mail-In; Up to 100 Entries)",
    frequency: "Enter Daily",
    ends: "2027-06-30",
    url: "https://lolsurprisemusicfestival.turnkeysweeps.com",
    hot: true,
    added: "2026-11-09",
  },

  {
    id: 474,
    title: "ampm “Scratch” Instant Win Game",
    type: "instant",
    prizes: "205,000 Winners: 100,000 × Free 12 oz Hot Coffee ($1.69), 60,000 × Free Medium Fountain Drink ($1.29), 30,000 × Free Medium Freeze ($0.89), 10,000 × Free 3-Pack Cookies ($1.49), 5,000 × Free Rib Sandwich ($3.49) (Total ARV ~$305,450); AZ, CA, NV Only, 18+ (Free ampm App Account; Free Mail-in AMOE, 10 Scratchers/Day)",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.ampm.com/",
    added: "2026-11-10",
  },

  {
    id: 509,
    title: "Steamy Kitchen “Cooking Essentials $10 Amazon Gift Card” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 Amazon Gift Cards Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://steamykitchen.com/255748-cooking-essentials-10-amazon-gift-card-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 510,
    title: "Steamy Kitchen “$10 Foodie Treat PayPal” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://steamykitchen.com/255767-10-foodie-treat-paypal-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 511,
    title: "Steamy Kitchen “$10 PayPal Snack Time Surprise” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://steamykitchen.com/255786-10-paypal-snack-time-surprise-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 512,
    title: "Steamy Kitchen “$10 Amazon Cozy Autumn Gatherings” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 Amazon Gift Cards Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://steamykitchen.com/255812-10-amazon-cozy-autumn-gatherings-instant-win.html",
    added: "2026-11-12",
  },

  {
    id: 524,
    title: "Steamy Kitchen “$10 PayPal Favorite Foods, On Us” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-06",
    url: "https://steamykitchen.com/255876-10-paypal-favorite-foods-on-us-instant-win.html",
    added: "2026-11-13",
  },

  {
    id: 525,
    title: "Steamy Kitchen “$10 PayPal Weeknight Dinner” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://steamykitchen.com/255835-10-paypal-weeknight-dinner-instant-win.html",
    added: "2026-11-13",
  },




  {
    id: 552,
    title: "ECS Tuning & Turner Motorsport \u201cHoliday 2026\u201d Instant Win Game and Sweepstakes",
    type: "instant",
    prizes: "225 Instant Winners: $20 Store Credit Each ($4,500) + Sweepstakes: $10,000 Store Credit (or $5,000 Cash), $2,500 Credit, $1,000 Credit (Total ARV $18,000); 50 US + DC + Canada (Excl. Quebec), Age of Majority (Licensed Drivers; 19+ AL/NE, 21+ MS)",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://spintowin.ecstuning.com",
    hot: true,
    added: "2026-11-15",
  },

  {
    id: 596,
    title: "Kinder Joy “Find the Golden Toy” Instant Win Game",
    type: "instant",
    prizes: "416 Winners: Grand: 4-Day/3-Night NYC Trip for 4 — Harry Potter and the Cursed Child Tickets + $1,000 Check + $500 Harry Potter Shop Gift Card (ARV $10,000) + 415 Instant-Win Harry Potter Prizes: Gift Trunks, Duffle Bags, Wands, Pin Sets, Mugs, Plush Sets, Hogwarts Express Tickets (Total ARV $20,675); 50 US + DC, 18+ (Code from Specially Marked Kinder Joy or Free Mail-in AMOE Code; 1 Entry per Code/Day)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://kindersweeps.com",
    hot: true,
    added: "2026-11-18",
  },

  {
    id: 627,
    title: "RECOVER 180 \u201cHydrate Your Game\u201d Instant Win Promotion",
    type: "instant",
    prizes: "137 Instant Prizes: (15) RECOVER 180 Bundles (ARV $60.98 Each), (20) Cases of RECOVER 180 (ARV $29.99 Each) + (100) 20%-Off Discount Codes + Grand Drawing: (2) $1,000 StubHub Gift Cards + $250 Travel Gift Cards + Custom Athlete Videos + Autographed Jerseys + Mini Fridges + Year Supply of RECOVER 180 (ARV $2,090 Each; Total ARV $5,694.50); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://drinkrecover.com/pages/hydrateyourgame",
    added: "2026-11-20",
  },







  {
    id: 652,
    title: "Steamy Kitchen “$10 PayPal Family Feast” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-20",
    url: "https://steamykitchen.com/255930-10-paypal-family-feast-instant-win.html",
    added: "2026-11-23",
  },

  {
    id: 653,
    title: "Steamy Kitchen “$10 PayPal Lunch Time for the Family” Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-13",
    url: "https://steamykitchen.com/255907-10-paypal-lunch-time-for-the-family-instant-win.html",
    added: "2026-11-23",
  },

  {
    id: 661,
    title: "Jameson Black Barrel “Holiday” Instant Win Game",
    type: "instant",
    prizes: "20 Winners: Jameson Old Fashioned Cocktail Kit Each — Gold J Picks, Luxardo Cherries, Rocks Glasses, Mixing Beaker/Spoon, Jigger, Cherry Spoon, Recipe Card (ARV $95 Each; Total ARV $1,900; No Alcohol Included); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-11",
    url: "https://www.jamesonwhiskey.com/en-us/blackbarrelholiday",
    added: "2026-11-24",
  },





  {
    id: 699,
    title: "Steamy Kitchen \u201c$10 PayPal Season of Thanks\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US + Canada, 18+ (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-02-26",
    url: "https://steamykitchen.com/255978-10-paypal-season-of-thanks-instant-win.html",
    added: "2026-11-28",
  },

  {
    id: 718,
    title: "Sudocrem \u201cScan & Win\u201d Canada Instant Win Game",
    type: "instant",
    prizes: "248 Instant Winners: 100 \u00d7 $25 Amazon.ca Gift Cards, 100 \u00d7 Sudocrem Kits (ARV $63 CAD Each), 24 \u00d7 $100 Aleva Naturals Gift Cards + 24 \u00d7 $100 Manatomy Gift Cards (Instant ARV CAD $13,600; Total Campaign ARV CAD $25,192.68 incl. 88 Drawing Prizes); Canada Only, Age of Majority (Free Account; Plays Earned via Receipt Upload, Max 5/Day, or Free Mail-in; Skill-Testing Question Required)",
    frequency: "Enter Daily",
    ends: "2027-09-30",
    url: "https://www.sudocremscanandwin.ca/",
    added: "2026-11-30",
  },

  {
    id: 736,
    title: "Nutella “Fill Your Playbook” Instant Win Game",
    type: "instant",
    prizes: "1,601 Winners: 1 Grand Prize — 5-Day/4-Night European Trip for 4 incl. Airfare, Hotel + $3,000 Check (ARV $25,000) + 1,600 Instant Prizes: 80 Football Helmet Snack Bowls ($100), 64 Loungefly Backpacks ($80), 160 Stadium Blankets ($65), 160 Hats ($40), 480 T-Shirts ($20), 656 Plushie Key Chains ($12) (Total ARV $72,392); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://www.nutellaplaybook.com/",
    hot: true,
    added: "2026-12-01",
  },




  {
    id: 741,
    title: "Kinder Bueno “Yes Bueno” Sweepstakes and Instant Win Game",
    type: "instant",
    prizes: "3,509 Winners: Grand: $50,000 Certified Bank Check + 3,508 Instant Prizes incl. 13 Fan Cave Packages (70-Inch TV, Soundbar, LED Sign, Hoodie; ARV $2,865 Each), 2,000 × $50 Fanatics Gift Cards, Water Bottles, Sweatshirts, Slippers, Totes + T-Shirts (Total ARV $246,395); 50 US + DC + PR, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.kinder.com/us/en/xp/game-day-sweeps/",
    hot: true,
    added: "2026-12-02",
  },


  {
    id: 778,
    title: "Raising Cane\u2019s Caniac Elf on the Shelf Holiday Instant Win Game",
    type: "instant",
    prizes: "2,210 Winners (Total ARV $5,065): 25 Elf Plush Cane Boy + 25 Elf Plush Cane Girl ($15 Each), 100 Elf Plush Throw Blankets ($25 Each), 60 Elf Plush Ornaments ($10 Each), 500 FREE Sauce Codes + 500 FREE Toast + 500 FREE Drink + 500 FREE Fries (Mobile Pickup Only); US Incl. Territories, 13+ (Free Caniac Club Membership/Game Code Required; Limit 1 Prize/Person)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.raisingcanes.com/holiday/",
    added: "2026-12-05",
  },



  {
    id: 792,
    title: "Peligroso Tequila “Scratch the Serpent” Instant Win Game",
    type: "instant",
    prizes: "Instant Winners: Custom Sneakers OR $150 Adventure Gift Card (Winner Counts/ARV in Official Rules on Sponsor Site); TEXAS ONLY, 21+, Texas ZIP Required at Registration",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://peligrosotequilasweepstakes.com/",
    added: "2026-12-06",
  },






  {
    id: 865,
    title: "Steamy Kitchen \u201c$10 PayPal Merry Meals\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-03-12",
    url: "https://steamykitchen.com/256045-10-paypal-merry-meals-instant-win.html",
    added: "2026-12-12",
  },
  {
    id: 866,
    title: "Steamy Kitchen \u201c$10 PayPal Taste of the Holidays\u201d Instant Win Game",
    type: "instant",
    prizes: "5 Winners: $10 PayPal Cash Each (Total ARV $50); US (Free Spin-to-Win Wheel; Daily Spin)",
    frequency: "Enter Daily",
    ends: "2027-03-05",
    url: "https://steamykitchen.com/256002-10-paypal-taste-of-the-holidays-instant-win.html",
    added: "2026-12-12",
  },







// ---- Sweepstakes ----

  {
    id: 1153,
    title: "EatingWell \u201cGrocery Grab\u201d $25,000 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $25,000 Check; US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.eatingwell.com/sweepstakes/entry?sweepId=etg-25k-grcygrab-fall26",
    hot: true,
    added: "2027-01-01",
  },

  {
    id: 1154,
    title: "Pepsi \u201cGame Day\u201d NFL Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Grand: Trip for 2 to a 2027 Regular-Season NFL Game at a Pepsi-Pour Stadium \u2014 2 Tickets, Airfare, 2 Hotel Nights + $500 Check (ARV up to $4,400 Each) + 3 Custom NFL Jerseys ($250) + 3 \u00d7 $100 Restaurant Gift Card; US, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://pepsigameday.com/",
    hot: true,
    added: "2027-01-01",
  },

  {
    id: 1155,
    title: "American Red Cross Super Bowl LXI Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Super Bowl LXI in Los Angeles \u2014 Airfare, 3 Nights at Omni Los Angeles (Feb 12\u201315, 2027), 2 Game Tickets, 2 Super Bowl Experience Tickets + $1,000 Visa Prepaid Card (ARV $9,500; Up to 5 Entries Total, No Donation Necessary); 50 US + DC, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.redcrossblood.org/Superbowl",
    hot: true,
    added: "2027-01-01",
  },

  {
    id: 1156,
    title: "point.me \u201cMillion Points\u201d Travel Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Up to $10,000 in Flights and/or Hotel Stays Booked by Sponsor (Approx. 1,000,000 Points; Bonus Entries via Instagram and Free point.me Account); 50 US + DC Excl. NY/FL, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.point.me/l/planuary",
    added: "2027-01-01",
  },

  {
    id: 1157,
    title: "Regal Cinemas \u201cHeroes Unite Prize Pack\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Avengers: Doomsday Prize Pack \u2014 Signed Cast Poster, Hot Topic Snapback Cap, Hair Claw + Hair Axe Stick Set (ARV $684.30; Enter via Regal Rewards, Email or Instagram Comment); US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://rewards.regmovies.com/",
    added: "2027-01-01",
  },

  {
    id: 1158,
    title: "My Nintendo \u201cPikmin Party\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: Pikmin Game Throw Blanket + Pikmin 2027 Wall Calendar with Bonus Stickers (ARV $49.98 Each; 10 Platinum Points per Entry, Limit 10 Entries, Nintendo Account Required); 50 US + DC + Canada Excl. Quebec, 13+",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://my.nintendo.com/rewards/a022fcb916901f0d",
    added: "2027-01-01",
  },

  {
    id: 1159,
    title: "Unreal Snacks \u201cHome for the Holidays\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: KitchenAid Stand Mixer, 6 Bags of Unreal Snacks, Unreal Snack Club Sweatshirt, Tower 28 Lip Softie + Dusen Dusen Oven Mitts (ARV $600; Instagram Entry \u2014 Follow, Like, Comment + Tag); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.instagram.com/p/DhdXCutDQk7/",
    added: "2027-01-01",
  },

  {
    id: 1160,
    title: "Stix Golf \u201cJanuary Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Stix Compete Iron Set (4-Iron through Pitching Wedge) + Compete Wedge Set 52\u00b0/56\u00b0/60\u00b0, Right-Handed (ARV $848; Bonus Entries for Text Signup); 50 US + DC, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-01-28",
    url: "https://stix.golf/pages/sweepstakes",
    added: "2027-01-01",
  },

  {
    id: 1161,
    title: "BioSteel iPhone 17 Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Apple iPhone 17 256GB (Est. ARV $929; Bonus Entries via Gleam Actions, Daily Review Entry); US + Canada Excl. Quebec, 13+",
    frequency: "Enter Daily",
    ends: "2027-02-01",
    url: "https://biosteel.ca/pages/giveaways",
    added: "2027-01-01",
  },

  {
    id: 1162,
    title: "iDrop News iPhone 17 Pro Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Apple iPhone 17 Pro 256GB (ARV $1,099); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://www.idropnews.com/giveaways/iphone-17-pro-giveaway-win-a-free-iphone",
    added: "2027-01-01",
  },

  {
    id: 1163,
    title: "Rocky\u2019s Hot Sauce \u201cPick Your 12\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Custom 12 Pack of 5 oz Bottles (ARV $90) + 4 Weekly Winners: Mini 6 Pack (ARV $25 Each; Free Entry Form Earns 50 Tickets, Limit 2 Free Forms / 100 Tickets); US, 18+",
    frequency: "Enter Monthly",
    ends: "2027-01-31",
    url: "https://rockyshotsauce.com/pick-your-12/",
    added: "2027-01-01",
  },

  {
    id: 1164,
    title: "ANKR-POINT Monthly Giveaway \u2014 January 2027",
    type: "sweepstakes",
    prizes: "1 Winner per Monthly Period: ANKR-POINT Bow Carrier, Right- or Left-Handed (ARV $124.99); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-01-31",
    url: "https://getankrpoint.com/pages/giveaway",
    added: "2027-01-01",
  },

  {
    id: 1139,
    title: "HowToo “Dream Build Giveaway”",
    type: "sweepstakes",
    prizes: "Grand Prize: Up to $150,000 — Up to $100,000 Toward Winner-Chosen Vehicle + Up to $25,000 Parts/Accessories + Up to $25,000 Installation/Customization; 4 Finalists: $5,000 HowToo Credit Each (Total Up to $170,000; Free Account Actions/Mail-in AMOE, No Purchase Necessary); 50 US, 18+ (Age of Majority)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://howtoo.com/giveaway",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1140,
    title: "T-Mobile Tuesdays Week #552 Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $27,000 Check + $11,571 for Taxes/Other Use (ARV $38,571); 20 First Prizes: $270 Check Each (Total ARV $43,971; Free Online AMOE or T-Life App, Not Both); 50 US + DC + PR + USVI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://amoe.tmt.t-mobile.com/",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1141,
    title: "Joy Rewards “Trip to Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 2 Super Bowl LXI Tickets (Feb 14, 2027, Inglewood, CA), 3 Hotel Nights, Round-Trip Coach Flights for 2, Hotel/Game Bus, 2 Gift Bags + $750 Check (ARV Up to $13,450; Each Joy Coin = 1 Entry, Joy Rewards Account Required); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-01-21",
    url: "https://www.us-joy.com/",
    hot: true,
    added: "2026-12-31",
  },

  {
    id: 1142,
    title: "Gambino’s “Trip to New Orleans” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to New Orleans Feb 5–9, 2027 — 4 Nights at The Blake Hotel, Balcony Parade Tickets Feb 6 & 7 with Meals, Ground Transportation + Round-Trip Coach Airfare Up to $1,000 Total or $1,000 Visa Gift Card (ARV $4,999; Free Entry Form = 25 Entries); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://gambinos.com/pages/giveaway",
    added: "2026-12-31",
  },

  {
    id: 1143,
    title: "Marriott Bonvoy “Celine Dion Paris 2026–2027” Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: 2 Tickets to Celine Dion in Paris (May 2027) + 1-Night Hotel Stay for 2 at Le Méridien Paris Arc de Triomphe (ARV $1,521–$1,755 Each, Total $4,797; Airfare Not Included; Free Marriott Bonvoy Membership Required); 50 US + DC + Listed Countries, 18+",
    frequency: "Enter Once",
    ends: "2027-04-08",
    url: "https://www.joinmarriottbonvoy.com/CelineDionParis/EN-GB",
    added: "2026-12-31",
  },

  {
    id: 1144,
    title: "Chicago Bears App Scavenger Hunt Sweepstakes",
    type: "sweepstakes",
    prizes: "Daily Prizes Dec 28–Jan 3 (Total ARV $3,738.10): Dr Pepper 12-Packs/Cases, $230 Bears Pro Shop Gift Card, Autographed Gear + Final Day: 2 Tickets + Parking Pass for a 2027 Bears Home Game, Bears Jacket + 1-Year Dr Pepper Supply (ARV $1,129.48; Find/Tap Hidden Dr Pepper Can in Bears App Daily from 9 AM CT); US Excl. RI, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://links.chgobrs.com/p8NWu4",
    added: "2026-12-31",
  },

  {
    id: 1145,
    title: "Valvoline Instant Oil Change “Winter Visa Gift Card” Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: $500 Visa Gift Card Each (Total ARV $3,000; Pick Jacksonville, FL or Mooresville, NC Drawing Location; No Purchase/Visit Required); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.vioc.com/qas/cltgiveaway/",
    added: "2026-12-31",
  },

  {
    id: 1146,
    title: "Denver Broncos “Home Team Partner” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 VIP Tailgate Passes + 4 Field-Level Tickets to Broncos vs. Chargers at Empower Field at Mile High (Jan 9 or 10, 2027) + 1 Autographed Jersey (ARV $1,250); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://web.witcontests.com/broncos/sweepstakes/win/home-team-partner-260803",
    added: "2026-12-31",
  },

  {
    id: 1147,
    title: "TestAce Giveaway: $250 and a Year of TestAce Pro",
    type: "sweepstakes",
    prizes: "4 Prizes (1 per App — Instagram, TikTok, YouTube, Facebook): $250 + 1 Year TestAce Pro Each (ARV $449 Each, Total $1,796; Comment on Giveaway Post + Free TestAce Account); 50 US + DC, 13+ (Under 18 Needs Parent/Guardian Permission)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://testace.org/giveaway/",
    added: "2026-12-31",
  },

  {
    id: 1148,
    title: "comfiroom January 2027 Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 1 comfiroom Single-Seat Home Theater Recliner of Choice (Simple or Classic Series), Worth Up to $899 (Gleam Entry Actions, Daily Return Entries); US, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://wn.nr/PErXjph",
    added: "2026-12-31",
  },

  {
    id: 1149,
    title: "Alaskan Seafood Guys “20 Person Seafood Boil” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 20 Person Seafood Boil Package — Shrimp, Snow Crab, Crab and Shrimp + Lobster Clam Bake Kits (ARV $625); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://app.viralsweep.com/sweeps/full/187dcd-243866",
    added: "2026-12-31",
  },

  {
    id: 1150,
    title: "ProAudioStar “Mackie CR8SBT Studio Subwoofer” Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Mackie CR8SBT Studio Subwoofer with Bluetooth (ARV $199.99); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://wn.nr/RzEChp8",
    added: "2026-12-31",
  },


  {
    id: 1125,
    title: "Adventure Canada \u201cWin an Expedition to Greenland and Labrador\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: Category 5 Superior Balcony Cabin for 2 Aboard Ocean Victory, Greenland & Wild Labrador Sailing Sept 26-Oct 10, 2027 \u2014 Charter Flight Toronto to Kangerlussuaq, Taxes/Fees, Jacket, Permits, Meals, Excursions + Basic Wi-Fi (ARV $40,295; Travel to Toronto / Return from St. John\u2019s Not Included; Limit 1 Entry per Person/Email); Worldwide Excl. Quebec, 18+",
    frequency: "Enter Once",
    ends: "2027-05-31",
    url: "https://www.adventurecanada.com/registration/contest-enter-to-win-an-expedition-to-greenland-and-labrador",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1126,
    title: "K-LOVE \u201c30 Day Challenge $2,027 Weekday Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: $2,027 Digital Visa Gift Card Each, One Each Weekday Jan 4-29, 2027 (Total ARV $40,540; Limit 1 Entry per Person/Email, Winner Must Answer/Return Call Within 27 Minutes); US + DC Excl. NY and Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://www.klove.com/faith/30-day-challenge",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1127,
    title: "Bunkie Life \u201c2027 Epic Winter Contest\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Choice of Bunkie Life Bunkie Kit \u2014 Haven Ultra with Loft (ARV $16,995), Rockwood 199 (ARV $16,995) or Hideaway 199 (ARV $16,495; Delivery/Permits/Foundation/Roofing/Labor Not Included; 1 Base Entry = 50 Entry Points, Bonus Activities Earn More); 48 Contiguous US + DC and Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://contest.bunkielife.com/epic-winter-contest-2027",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1128,
    title: "Crayola \u201cTeachers\u2019 Lounge Makeover\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "24 Grand Winners: $4,000 in Walmart Gift Cards + $1,000 in Crayola Art Tools Each, Plus Virtual Designer Consultation, Walmart Associate Volunteers + Makeover Reveal Box (Gift Cards Must Be Used for the Lounge Makeover); US, 18+, Must Be an Active Educator",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://crayola-walmart-sweepstakes.squarespace.com/",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1129,
    title: "Taba\u00f1ero \u201cNational Hot Sauce Day\u201d Giveaway",
    type: "sweepstakes",
    prizes: "2,200 Mini Sampler Sets (4 Mini Bottles, ARV $10 Each) + 2 Merch Bundles (ARV $75 Each) + 1 Golden Ticket: 60 \u00d7 5 oz Bottles (Year of Hot Sauce) + Merch (ARV $500; Total Value $22,650; Drawings Jan 8, 15 and 22, Non-Winners Carry Forward); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://tabanero.com/pages/national-hot-sauce-day",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1130,
    title: "KING\u2019S HAWAIIAN \u201cBest Slider In Football\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "40 Grand Winners: $500 Check Each (Total $20,000) + Weekly Prizes incl. Swag Boxes, Slider Slicers, Cutting Boards, Eli Manning Signed Football/Jersey/Bullhorn + Battery Grill (Cumulative ARV of All Prizes $49,665; One Current-Video Entry per Day); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.bestsliderinfootball.com",
    hot: true,
    added: "2026-12-30",
  },

  {
    id: 1131,
    title: "Expedia Cruises \u201cCaribbean Cruise for Two\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Caribbean Cruise for 2 (Standard Outside Stateroom, Most Onboard Meals/Activities/Entertainment Included) + Roundtrip Economy Airfare for 2 (Estimated Value up to $5,000 incl. Taxes/Fees/Port Charges; Limit 1 Entry per Person, Newsletter Signup on Form); US incl. Puerto Rico, Canada incl. Quebec and Mexico, 21+",
    frequency: "Enter Once",
    ends: "2027-12-01",
    url: "https://www.expediacruises.com/en-us/corporate/Contest",
    added: "2026-12-30",
  },

  {
    id: 1132,
    title: "Valpak \u201cPuppy Bowl\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "50 Winners: $100 e.l.f. Cosmetics Gift Card Each (Total ARV $5,000; Each Daily Entry Requires a Pet Photo + Title + Caption, Closes 8:00 AM ET Feb 15); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-02-15",
    url: "https://www.valpak.com/puppy",
    added: "2026-12-30",
  },

  {
    id: 1133,
    title: "Abe\u2019s \u201cGraduate Scholarship\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check for Graduate School Expenses (Total ARV $5,000; No Abe Loan Required); 50 US + DC, 18+, Enrolled in a Graduate Program at an Eligible US Title IV Institution (Excl. For-Profit) or Parent of Such a Student",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://abestudentloans.com/resources/scholarships/graduate-college-scholarship-sweepstakes-2026-27/",
    added: "2026-12-30",
  },

  {
    id: 1134,
    title: "Garden Tower Project \u201c12th Annual Garden Tower Giveaway\u201d",
    type: "sweepstakes",
    prizes: "258 Winners (Over $6,800 Total): 1 First Place Garden Tower 2 Family Bundle ($1,079) + 3 Live Plant Bundles + Composting Worms + Free Shipping, 7 Second Place Garden Tower 2 ($399) + Free Shipping + Live Plants Bundle, 250 Third Place $100 Garden Tower 2 Discount + Seed Packet + Seed-Saving Ebook; US and Canada Only",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://gt.gardentowerproject.com/annual-giveaway-2027/",
    added: "2026-12-30",
  },

  {
    id: 1135,
    title: "Maison Demain \u201cParis For Two\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Round-Trip Economy Airfare for 2 from a Major Contiguous-US Airport to Paris, 3 Nights at a 4-Star Paris Hotel + L\u2019Ovale Diamond Pendant Necklace in 14K Gold, 1/4 Carat (Retail $775; Grand Prize ARV $4,400; Limit 1 Entry per Person/Email via Entry Popup on Sponsor Site); US 50 + DC 18+ (19 AL/NE, 21 MS), Canada incl. Quebec Age of Majority, UK and Mainland France 18+",
    frequency: "Enter Once",
    ends: "2027-05-30",
    url: "https://demaindiamonds.com/",
    added: "2026-12-30",
  },

  {
    id: 1136,
    title: "GFUEL \u201cNintendo Switch 2 Giveaway\u201d 2027",
    type: "sweepstakes",
    prizes: "10 Monthly Winners (1 per Entry Period): Nintendo Switch 2 Console + 2 Controllers Each (ARV $449.99 Each, Games Not Included; Limit 2 Entries per Person per Monthly Period, Entries Do Not Carry Over); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-08-27",
    url: "https://gfuel.com/pages/nintendo-switch-2-sweepstakes-entry-rules",
    added: "2026-12-30",
  },

  {
    id: 1137,
    title: "Taylor Guitars \u201cSigned Ben Harper Gold Label 512e\u201d Guitar Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: New Taylor Gold Label 512e Special Edition Acoustic Guitar Signed by Ben Harper (ARV $2,999; Entry Joins Taylor Insider Email List); 50 US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-26",
    url: "https://insider.taylorguitars.com/sweepstakes-us",
    added: "2026-12-30",
  },


  {
    id: 1111,
    title: "The Humiovi \u201c$5,000 Holiday Giveaway\u201d",
    type: "sweepstakes",
    prizes: "30 Winners: Sterling Silver Jewelry Prizes (Total ARV $5,000; No Purchase Necessary \u2014 Enter via Follow + Like + Comment on Instagram/TikTok/Facebook, Plus Free Website Bonus Entry); US, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://humiovisedona.com/giveaway",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1112,
    title: "The Points Guy \u201c1 Million Chase Ultimate Rewards Points\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 1,000,000 Chase Ultimate Rewards Points (ARV $15,000) + One-on-One Trip-Planning Session with Brian Kelly (ARV $1,000; Free Prizeo Entry = 2,500 Entries per Submission, Max 5,000 per Person, No Donation Necessary; Alternative Prize if No Eligible Chase Account); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-23",
    url: "https://www.prizeo.com/campaigns/the-points-guy/tpg-1millionchase-2026",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1113,
    title: "Charitybuzz \u201cWhat Would You Do With $10K?\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Electronic Transfer (ARV $10,000; Free Prizeo Entry = 2,500 Entries per Submission, Max 5,000 per Person, No Donation Necessary); 13+ Worldwide Excl. Cuba, Iran, Iraq, North Korea, Myanmar, Sudan, Syria and Quebec (Under 18 Needs Parent/Guardian Permission)",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://www.prizeo.com/campaigns/charitybuzz/eif-10k-cash-2026",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1114,
    title: "Alltroo \u201cRally for a Getaway to Universal Orlando Resort\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Universal Orlando Trip for 4 \u2014 6 Nights at Loews Portofino Bay Hotel, 4 \u00d7 5-Day Park-to-Park Tickets incl. Epic Universe + Volcano Bay Day, 4 \u00d7 2-Park Express Unlimited Passes, $500 Universal Gift Card + up to $2,000 Airfare Voucher (Total ARV $11,500; Free Mail-In Entry for 2,500 Entries, Must Be Received by Jan 29, 2027, No Donation Necessary); US + Canada, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://alltroo.com/rally/getaway-53/",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1115,
    title: "Road Ranger \u201cBig Game Ultimate Fan\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Super Bowl LXI Tickets ($12,000), 3 Hotel Nights ($1,800), Pregame Experience ($1,000) + $5,000 Cash (Total ARV $19,800; Enter in Person via QR Code at Participating Illinois Road Ranger Locations or Rewards App, Limit 1 per Day); US, 21+ with Valid Photo ID",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://roadrangerusa.com/sweepstakes",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1116,
    title: "Wise Snacks \u201cBig Game Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: PS5 Slim 1TB Console, EA Sports Madden NFL 27 for PS5, Turtle Beach Atlas 200 Headset + Insignia 55-Inch F50 4K Fire TV (ARV $1,129.96 Each, Total ARV $11,299.60; Limit 1 Entry per Person/Email); 48 Contiguous US + DC, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.wisegameday.com",
    hot: true,
    added: "2026-12-29",
  },

  {
    id: 1117,
    title: "American Campus \u201c$5,000 Austin Basketball Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Cash by Check (Limit 1 Entry per Person, Online/Text/Mail-In); 50 US + DC Excl. FL, NY and RI, 18+, Must Be Enrolled at UT Austin for 2026-2027 Academic Year",
    frequency: "Enter Once",
    ends: "2027-03-03",
    url: "https://www.americancampus.com/ATX-Basketball-Giveaway-Entry",
    added: "2026-12-29",
  },

  {
    id: 1118,
    title: "Crayola \u201cCreativity Launches the Future\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Grand Winners: $500 in Crayola Art Supplies + Kennedy Space Center Visitor Complex Admission/VIP Experience Trip June 21-23, 2027 \u2014 Airfare, Ground Transport, Hotel + Meals near Merritt Island, FL (Total Value TBD in Rules; Limit 1 Entry per Person); US Excl. NY and FL, 18+, Must Be Elementary/Middle School Educator to Win",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.crayola.com/CreativityLaunchestheFuture",
    added: "2026-12-29",
  },

  {
    id: 1119,
    title: "Cheez-It \u201cCouch Committee Free Cheez-It for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "18 Weekly Winners: 1 Year of Cheez-It Crackers \u2014 24 \u00d7 12.4 oz Boxes via 2 Online Codes (ARV $120 Each, Total ARV $2,160; Vote on Weekly Debate Topic, Limit 1 Entry per Weekly Period, No Period Starting Dec 24); 50 US + DC, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-27",
    url: "https://www.cheezit.com/couchcommittee",
    added: "2026-12-29",
  },

  {
    id: 1120,
    title: "Melissa\u2019s Produce \u201cWin a Year of Melissa\u2019s Coffee\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2-Pack of Melissa\u2019s Coffee (Two 10 oz Whole-Bean Bags) Delivered Monthly for 12 Months + Free Coffee Tasting Guide for Entrants (Marketing Email Consent Required); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://lp.constantcontactpages.com/sl/KhCwsga/wincoffee",
    added: "2026-12-29",
  },

  {
    id: 1121,
    title: "Jam City \u201cWelcome to Hogwarts! Harry Potter: Hogwarts Mystery\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hogwarts House Mascot Soft Toys, Large Hedwig Soft Toy, Mini Hogwarts Trunk, Triwizard Light-Up Cup + 100 In-Game Energy (MSRP $170), 27 Runner-Up: 100 In-Game Energy Each (MSRP $8; Limit 1 Entry per Person); US Excl. RI + Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://jamcity.com/sweepstakes/harry-potter-hogwarts-mystery-welcome-to-hogwarts-sweepstakes/",
    added: "2026-12-29",
  },

  {
    id: 1122,
    title: "Fetch Play \u201cFive Million Points\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "500 Winners: 10,000 Fetch Points Each (Total Value approx. $5,000; Enter via Fetch Play Game Task in Fetch App or Free Mail-In Postcard, Limit 3 Entries Total per Person, Max 2 via Task); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://help.fetch.com/hc/en-us/articles/58397699164819-FETCH-PLAY-FIVE-MILLION-POINTS-SWEEPSTAKES-Sweepstakes",
    added: "2026-12-29",
  },


  {
    id: 1124,
    title: "Madison Creek Outfitters & Hari Mari \u201cHoliday Adventure Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: $1,000 Madison Creek Outfitters Gift Certificate + $1,000 Hari Mari Gift Certificate (Total ARV $2,000; Limit 1 Entry per Person/Email, Marketing Emails from Both Brands); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://madisoncreekoutfitters.com/pages/hari-mari-giveaway",
    added: "2026-12-29",
  },


  {
    id: 1096,
    title: "Robinhood \u201cMillion Dollar Drop\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $1,000,000, 10 Winners: $100,000 Each, 10,000 Winners: $100 Each ($3,000,000 Total Pool; Free AMOE Essay = 100 Entries per Unique Original Non-AI Essay, 500\u20135,000 Characters, Repeat with New Essays up to 100,000 Entries per Entry Period); 50 US + DC + AS/GU/MP/PR/VI, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://milliondollardrop.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1097,
    title: "Klapped Kustoms \u201cKK07\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2024 GMC 3500 (ARV $65,000) + $10,000 Cash Check (Total ARV $75,000; Free AMOE Once per Calendar Day, 100 Entries per Submission, 6,000-Entry Cap per Person); 48 Contiguous US + DC, 18+ (19 AL/NE, 21 MS), Canada Excl. Quebec Also Eligible per Rules",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://klappedkustoms.com/pages/amoe",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1098,
    title: "EV Auto Tesla Model 3 Giveaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2022 Tesla Model 3 (ARV $35,000) or Cash Alternative Equal to One-Third of ARV, Plus up to $1,000 Delivery/Travel (Free Entry Once per 24 Hours); US Excl. RI, MN, FL and NY, 18+ / Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-02-15",
    url: "https://www.evmerch.com/pages/fmoe",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1099,
    title: "Pork Rind Appreciation Day \u201cIt\u2019s Crunch Time 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand: 12-Month Supply of Southern Recipe Small Batch Pork Rinds (ARV $395.28) + Choice of Championship-Game Trip for 2 to Atlanta Feb 13, 2028 \u2014 Airfare, 3 Nights Hotel, Ground Transport (Total ARV $39,170.03) or $10,000 Cash (Total ARV $10,395.28; 1 Initial + Social Entries + 1 Bonus per 24 Hours, Max 68); 45 Contiguous US States + DC Excl. FL, NY and RI, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.porkrinds.com/pages/porkrindappreciationday",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1100,
    title: "BikersWin \u201cWin a Motorcycle\u201d Sweepstakes 2027",
    type: "sweepstakes",
    prizes: "1 Winner: New Motorcycle of Winner\u2019s Choice up to $20,000 (ARV Max $20,000, No Cash Alternative; Motorcycle License/Endorsement + Insurance Required to Take Delivery; Limit 1 Entry per Person for Entire Period); 50 US + DC, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Once",
    ends: "2027-12-10",
    url: "https://bikerswin.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1101,
    title: "Ronbow Holiday Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: $10,000 Ronbow Store Credit Each (Total ARV $30,000; Limit 1 Entry per Person/Email for Entire Period, Ends Feb 28, 2027 or Third Drawing if Earlier); Alameda, Contra Costa, Marin, Monterey, Napa, San Benito, San Francisco, San Mateo, Santa Clara, Santa Cruz, Solano and Sonoma Counties, CA Only, 18+, Must Not Have Paid Ronbow for Products/Services",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://ronbow.com/holiday900",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1102,
    title: "Bandero Tequila New England \u201cBandero $10k Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash (Limit 1 Entry per Person/Email); CT, ME, MA, NH, RI and VT Only, 21+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.bandero.com/bandero-ne-sweepstakes",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1103,
    title: "Aidan & Steve 12 Day Giveaway 2026/27",
    type: "sweepstakes",
    prizes: "$10,000 Prize Pool, Daily Drawings: PS5 Pro/GTA VI, Cash, Meta Ray-Ban Glasses, AirPods Pro, Nintendo Switch 2, iPad mini, MacBook Air, iPhone Duo and More + $1,500 Cash Grand Prize Drawn Jan 8, 2027 (Limit 1 Entry per Person, Counts for Remaining Daily Draws; Email + Mobile + Marketing-Text Consent Required); 18+ Where Permitted",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://the12daygiveaway.com",
    hot: true,
    added: "2026-12-28",
  },

  {
    id: 1104,
    title: "Titan Nutrition x Stamina Fitness \u201cNever Miss a Workout Again\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Stamina X Air Bike, X Fortress Power Tower, Two 50 lb Versa-Bell Adjustable Dumbbells, 36 lb Adjustable Kettlebell, Flat Bench, EVORoller Foam Roller + 1 Year of Titan Supplements and Shaker (ARV $6,035.39; Limit 1 Free Entry per Person); US Excl. NY, FL and RI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://titannutrition.net/pages/stamina-giveaway",
    added: "2026-12-28",
  },



  {
    id: 1107,
    title: "House of Known Golden Ticket Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Grand: 2 Hilary Duff Tour Tickets, Round-Trip Airfare, 1-Night Hotel, Ground Transportation/$100 Rideshare Voucher + Meet & Greet in US Concert City of Choice (ARV $1,450 Each), 12 Runner-Up: Home Fragrance Starter Kit (ARV $57.96 Each; Total ARV $7,945.52; Limit 1 Entry per Entrant); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://houseofknown.com/pages/golden-ticket",
    added: "2026-12-28",
  },

  {
    id: 1108,
    title: "2027 AQS Quilters Grand Giveaway \u2014 Daytona Beach",
    type: "sweepstakes",
    prizes: "1 Winner: AQS Eastern Caribbean Quilt Cruise Double-Occupancy Inside Cabin ($2,104) + WonderFil Thread Bundles + Quilters Select Bundle ($1,200) + Panasonic Cordless Iron ($94.95) (Total ARV $4,932.55; Limit 1 Entry per Household/Email); Contiguous US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-13",
    url: "https://www.americanquilter.com/giveaway/2027-aqs-quilters-grand-giveaway-daytona-beach/",
    added: "2026-12-28",
  },


  {
    id: 1110,
    title: "Colgate \u201cOptic Obsessed Holiday Beauty Box\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "250 Winners: Colgate Optic Obsessed Holiday Beauty Box \u2014 Optic White Pro Series Toothpaste and Toothbrush, EltaMD UV Daily Tinted Trial, EltaMD UV Skin Recovery Green Tint, PCA SKIN Triple Exfoliation Peel Pads (ARV $155 Each, Total ARV $38,750; Limit 1 Entry per Person/Email); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://www.colgateopticobsessed.com/",
    added: "2026-12-28",
  },


  {
    id: 1081,
    title: "SITKA x Scout Campers Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Scout Camper SITKA Edition ($55,000; Used Photoshoot Unit, Truck Not Included), $2,500 SITKA Gift Card, Gozney Tread Peak Bundle ($1,239), MKC Culinary Set ($1,325), $1,000 Method Wheels Gift Card + Dometic CFX5 75DZ Cooler ($1,350; Total ARV $62,414; Limit 1 Entry per Person); US Excl. RI/FL/NY, 18+",
    frequency: "Enter Once",
    ends: "2027-02-07",
    url: "https://www.sitkagear.com/scout",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1082,
    title: "Wild Bear Nature Center 2027 Toyota Land Cruiser Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Adventure-Ready Premium Package 2027 Toyota Land Cruiser (Approx. $75,000) or $50,000 Cash (Subject to $210,000 Minimum Donation Proceeds, Otherwise Reduced Cash Prize per Rules; Donation Entries or Free Mail-In AMOE); 18+ / Age of Majority, Excl. WA",
    frequency: "Enter Once",
    ends: "2027-02-25",
    url: "https://www.tapkat.org/wild-bear-nature-center/r9j679",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1083,
    title: "Big Bag Outdoors BB7 2026 Phoenix 920 Bass Boat Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Phoenix 920 Elite X Bass Boat (ARV $60,000) or $50,000 Cash/Check Option (Purchase, Email Signup or Mail-In Entries \u2014 Mail-In Worth 50 Entries, Postmarked by Jan 14, 2027; Limit 250,000 Entries per Person); USA + Canada, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.bigbagoutdoors.com",
    hot: true,
    added: "2026-12-27",
  },

  {
    id: 1084,
    title: "Dirt Dudes Project Ghost Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Polaris Xpedition (ARV $30,000) + 2026 EQ Outdoors Trailer (ARV $10,000; Max Total ARV $40,000; 1 Entry per $5 Purchase or Free Mail-In Postcard, Max 1,000 Entries per Person, Mail Received by Mar 8, 2027); 48 Contiguous US + DC, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://dirtdudesutv.com/pages/giveaway",
    hot: true,
    added: "2026-12-27",
  },



  {
    id: 1087,
    title: "French Bee Airlines \u201c10 Amour Years\u201d Dream Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Choice of Paris or Tahiti Trip for 2 \u2014 Round-Trip Premium Cabin Tickets (ARV up to $5,000), 4 Nights 4-Star Hotel (ARV up to $2,300) + Ground Transport (ARV up to $500; Total ARV up to $7,800; Limit 1 Entry Total, Mobile Verification Required, Valid US Passport Required to Win); 50 US + DC, 18+ (19+ AL/NE, 21+ MS)",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://frenchbee10amouryears.brandmoverscf.com",
    added: "2026-12-27",
  },

  {
    id: 1088,
    title: "Visit Myrtle Beach \u201cMake Your Myrtle Moment\u201d NC State Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 5-Day/4-Night Oceanfront Myrtle Beach Stay for 2, 2 Tickets to Two Attractions/Theaters, $100 Food Credit + 4 Tickets to NC State Men\u2019s Basketball Non-Conference Game (ARV $3,500\u2013$4,000; Transportation Not Included; Limit 1 Entry per Person/Email); 50 US + DC, 25+",
    frequency: "Enter Once",
    ends: "2027-02-27",
    url: "https://www.visitmyrtlebeach.com/plan/contests/ncstate-wolfpack",
    added: "2026-12-27",
  },

  {
    id: 1089,
    title: "Kretschmar and Jewel \u201cFree Groceries for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $6,000 in Jewel Gift Cards Each (Total Value $12,000; Limit 1 Entry per Person per Day); IL/IN/IA/WI Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://www.atjewelosco.com/kretschmar",
    added: "2026-12-27",
  },

  {
    id: 1090,
    title: "Korbel Rodeo Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 Tickets to a Houston Rodeo Show in March 2027 with Sponsor-Selected Airfare, Lodging + Local Transportation (ARV $3,000; Limit 1 Entry per Person per Day); 50 US + DC Excl. MD, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://freixenetmionettosweeps.com/rodeo",
    added: "2026-12-27",
  },

  {
    id: 1091,
    title: "Modelo \u201cHere for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "20 Winners: $500 Sponsor-Specified Gift Card Each (Total ARV $10,000; Limit 1 Entry per Person per Day); 21+ in AK/AL/AZ/CA/CO/GA/HI/ID/LA/MT/NV/NM/NC/OR/SC/TN/TX/UT/WA/WY Only",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://cbisweeps.com/herefortheholidays",
    added: "2026-12-27",
  },



  {
    id: 1094,
    title: "Eddie Bauer 2026 Winter Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,500 Digital eddiebauer.com Gift Card (ARV $1,500; Up to 3 Entries via Email/SMS/Order Methods; Not Open to Current Eddie Bauer Email Subscribers per Rules); 50 US + DC Excl. RI/Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.eddiebauer.com/pages/2026-winter-sweepstakes",
    added: "2026-12-27",
  },


  {
    id: 1065,
    title: "Reel Chance Lake & Bay Boca Grande 21 + Chevy Silverado 2500 Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 2024 Lake & Bay Boca Grande 21 Boat with Mercury 400R + Trailer ($110,000), 2024 Chevy Silverado 2500HD LTZ Crew Cab 4WD ($52,500) + Modifications ($17,500; Total ARV $180,000) or $100,000 Cash Alternative Paid Monthly Over 24 Months (Purchase Entries $1 = 1 Entry \u2014 Free Mail-In Postcard AMOE in Official Rules, Postmarked by Feb 10, 2027); US + Canada, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-02-10",
    url: "https://reelchance.us/pages/lake-bay-chevy",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1066,
    title: "TaxSlayer \u201cSlay Your Refund\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Winners (1 per Entry Period): $3,804 Check Each (Total ARV $57,060; Limit 1 Entry per Person for Entire Period, Non-Winning Entries Carry Forward; No Purchase, Tax Filing or Account Needed, Mail-In AMOE Available); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-04-15",
    url: "https://www.taxslayer.com/sweepstakes",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1067,
    title: "College Avenue Student Loans $10K Scholarship Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Check (Limit 1 Entry per Person for Entire Period; No Purchase, Payment or Financial Disclosure Necessary); 50 US + DC, 16+ and Enrolled in High School/Post-Secondary School or Parent/Legal Guardian of an Enrolled Student (Valid SSN Required)",
    frequency: "Enter Once",
    ends: "2027-05-31",
    url: "https://www.collegeave.com/promotions/10k-sweepstakes",
    hot: true,
    added: "2026-12-26",
  },




  {
    id: 1071,
    title: "Regal Rewards \u201cAction Adventure New York\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to New York City \u2014 Roundtrip Flights, 3 Nights 4-Star Hotel with Daily Breakfast, Private 2-Hour Superhero-Inspired Stunts/Martial-Arts Masterclass, Aircraft and Space Museum + Skyscraper Experience Tickets, Fusion-Restaurant Dinner $100/Person (ARV $4,995; Up to 10 Entries/Day Combined \u2014 Free Email Entry in Official Rules, No Ticket Purchase Needed); 50 US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://www.regmovies.com/promotions/action-adventure-new-york-sweepstakes-rules",
    hot: true,
    added: "2026-12-26",
  },

  {
    id: 1072,
    title: "Yuengling \u201cBring The Tailgate\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $2,000 Game Day Your Way Visa Gift Card + Remaining January Prize Pack: Yuengling Kan Jam, Grill, Kanga Cooler, Beanie + 4 Coolies (ARV $168; Earlier Period Packs Already Drawn; Limit 1 Entry Total for Entire Period); AL, AR, CT, DE, FL, GA, IL, IN, IA, KS, KY, LA, MD, MA, MI, MO, NJ, NY, NC, OH, OK, PA, RI, SC, TN, TX, VA, WV, WI, MS + DC Only, 21+",
    frequency: "Enter Once",
    ends: "2027-02-15",
    url: "https://www.yuengling.com/2026-tailgate-sweeps/",
    added: "2026-12-26",
  },

  {
    id: 1073,
    title: "UEFA \u201cCreate The Perfect Match\u201d Game",
    type: "sweepstakes",
    prizes: "Remaining Drawings: 2 Tickets to a 2026/27 UEFA Champions League League Phase/Knockout Play-Off Match Chosen by PepsiCo, Return Economy Flights for Winner + Guest + 1 Hotel Night (ARV Not Stated; Match the Pairs to Enter, Limit 1 Entry Total, Free MyUEFA Account Required); Worldwide Excl. Russia, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.uefa.com/uefachampionsleague/campaign/pepsilays-theperfectmatch/",
    added: "2026-12-26",
  },

  {
    id: 1074,
    title: "Bakers Narrows Lodge \u201cDeep Freeze Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Deep Freeze Fishing Package for 4 in Manitoba \u2014 4 Nights Deluxe Private Log Cottage, One 8-Hour Guided Ice-Fishing Day on Lake Athapapuskow with Gear + Hot Breakfast Daily (ARV USD $1,630; Travel to Flin Flon, Fishing Licences and Other Meals Not Included, Trip Feb\u2013Mar 2027, Passport Required); 50 US + DC + Canada Excl. Quebec, 18+ / Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://bakersnarrowslodge.com/giveaway/",
    added: "2026-12-26",
  },

  {
    id: 1076,
    title: "Anglotopia \u201cThe Great British Book Giveaway\u201d",
    type: "sweepstakes",
    prizes: "1 Winner: Library of 25 British History/Culture Books (ARV About $700, No Cash Alternative; Bonus Entries Available; Entry Signs You Up for Anglotopia Daily Emails and Subscription Must Be Confirmed or Entry Does Not Count); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-15",
    url: "https://anglotopia.net/anglophilia/anglophile-alert/great-british-book-giveaway-win-25-books/",
    added: "2026-12-26",
  },

  {
    id: 1077,
    title: "INSP \u201cStash of Cash\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $500 Visa Gift Card (Limit 1 Entry per Person per Day, Online Entry Only); 50 US + DC, 18+, Physically Located in US at Entry",
    frequency: "Enter Daily",
    ends: "2027-02-01",
    url: "https://www.insp.com/sweepstakes",
    added: "2026-12-26",
  },

  {
    id: 1078,
    title: "Cisco \u201c12 Days of Learning\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "12 Winners: Voucher for One Cisco Associate-Level Certification Exam, 100% of Exam Fee (ARV Up to $300 Each, Up to $3,600 Total; Voucher Valid Until Jan 31, 2028); 18+, Excl. Quebec and Cuba/Iran/Syria/North Korea/Myanmar/Sudan",
    frequency: "Enter Once",
    ends: "2027-02-01",
    url: "https://learnwith.cisco.com/12-days-of-learning-giveaway.html",
    added: "2026-12-26",
  },

  {
    id: 1079,
    title: "Let's Get Posh \u201cI'm Dreaming of a Pink Christmas\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: Le Creuset Shell Pink Christmas Collection + $100 Williams Sonoma Gift Card (ARV $480 Total); US",
    frequency: "Enter Daily",
    ends: "2027-01-25",
    url: "https://letsgetposh.com/giveaway/im-dreaming-of-a-pink-christmas-win-a-le-creuset-christmas-collection-100-gift-card/",
    added: "2026-12-26",
  },


  {
    id: 1052,
    title: "NHL All-Star Fan Vote Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to 2027 NHL All-Star Weekend \u2014 Roundtrip Coach Airfare, 3 Hotel Nights + Tickets to NHL All-Star Game and All-Star Skills (ARV $5,000; Submit up to 10 Player Ballots per 24 Hours, Ballot Earns Entries Only If at Least 1 Pick Is Named to a 2027 All-Star Team; Free NHL Account + GameZone Profile Required); 50 US + DC + Canada and Select Countries, Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://gamezone.nhl.com/en/games/fanvote",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1053,
    title: "L.L.Bean \u201cAt The Mountain\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners (1 per Mountain Drawing): Four 2027/2028 Season Ski Passes to Ski Butternut (ARV $2,900), Bristol Mountain ($3,425) or ORDA Mountains ($4,976) + $500 L.L.Bean Gift Card Each (Total ARV $11,301; Limit 1 Entry per Person/Address/Email per Mountain Selection, Travel Not Included); 50 US + DC, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://llbeanatthemountain.com/",
    hot: true,
    added: "2026-12-25",
  },


  {
    id: 1055,
    title: "Crazy Mountain Film Festival Flyaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Boulder, CO for a Sundance Film Festival Event Jan 22\u201325, 2027 \u2014 Roundtrip Coach Airfare, 3 Hotel Nights, 2 Event Tickets + $200 Gift Card (Max ARV $4,500; 1 Online Entry + 1 Bonus Instagram Comment Entry, Max 2 Total); 50 US + DC, 21+ (Valid Photo ID Required)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.crazymountain.com/pages/promotions",
    hot: true,
    added: "2026-12-25",
  },

  {
    id: 1056,
    title: "Crunchyroll \u201cWitch on the Holy Night\u201d Premiere Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: 2-Day/1-Night Trip for 2 to Los Angeles for the Witch on the Holy Night Premiere (Expected Jan 26, 2027) \u2014 Roundtrip Coach Airfare, 1 Hotel Night, Airport Transfers + 2 Premiere Tickets (ARV $4,000 Each; Limit 1 Entry per Person); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://witchontheholynightsweeps.com/",
    added: "2026-12-25",
  },

  {
    id: 1057,
    title: "Circle K \u201cTalk 2 Us\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "182 Winners: $100 Circle K Gift Card Each (Total ARV $18,200; Drawings About Every 4 Weeks; Enter via Store Survey Opt-In or Free Online AMOE Form Linked in Official Rules, Limit 1 Entry per Week); US, 18+",
    frequency: "Enter Weekly",
    ends: "2027-05-27",
    url: "https://www.circlek.com/talk2us",
    added: "2026-12-25",
  },

  {
    id: 1058,
    title: "Lexar x Sonix \u201cMake It Your Muse\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Make It Your Muse Kit \u2014 Apple iPhone 18 Pro 256GB Burgundy ($1,199.99), Lexar 1TB Muse Ultra-Slim Portable SSD ($399.99) + 3 Sonix Phone Cases of Winner's Choice ($120; Total ARV $1,719.98; Limit 1 Entry per Person, Bonus Actions on Gleam Page); US Excl. Territories + Canada Excl. Quebec, 18+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://gleam.io/eBPSK/make-it-your-muse-lexar-x-sonix",
    added: "2026-12-25",
  },

  {
    id: 1059,
    title: "PowerNation \u201cWin New Wheels 2026\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,200 Gift Certificate for One Set of Wheels from The Wheel Group + The Wheel Group Brand Pack (ARV $100; Total ARV $1,300; 1 Standard Entry per Person/Email per Week + Daily Bonus Actions, Vehicle Details Required on Entry Form); 50 US + DC, Age of Majority",
    frequency: "Enter Weekly",
    ends: "2027-01-12",
    url: "https://thewheelgroup.powernationtv.com",
    added: "2026-12-25",
  },



  {
    id: 1062,
    title: "TEAM Coalition / Houston Texans \u201cResponsibility Has Its Rewards\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: Responsible Fan for the Game Prize Pack of Houston Texans + Bud Light Branded Items (ARV $100 Each; Pledge Online to Enter, 1 Entry per Game, Max 10 Entries; Everyone Who Pledges at Stadium Kiosks Gets a Free Non-Alcohol Beverage); 50 US + DC, 21+",
    frequency: "Enter Weekly",
    ends: "2027-01-10",
    url: "https://teamcoalition.org/sweepstakes/nfl/houston-texans-registration",
    added: "2026-12-25",
  },


  {
    id: 1039,
    title: "Hodge Twins #34 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2026 Ford Bronco ($69,749) + $10,000 Cash + One-Way Trip to Arkansas or Nevada to Pick Up Prize (Total ARV $81,749; Free Mail-In AMOE: 4x6 Postcard = 5,000 Entries, Limit 8 Postcards Postmarked by Jan 29 \u2014 See Official Rules); 48 Contiguous US Excl. NY/FL/AK/HI/DC, Age of Majority",
    frequency: "Enter Once",
    ends: "2027-01-29",
    url: "https://www.officialhodgetwins.com",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1040,
    title: "NBA Super Fan Challenge 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: 6-Day/5-Night Trip for 2 to NBA All-Star 2027 in Phoenix \u2014 Airfare, Hotel + Tickets to Select Events incl. All-Star Game (ARV $10,000 Each; Complete 3 Weekly NBA App Activities for 1 Entry/Week, Max 5 Entries incl. Optional Video Bonus; Free NBA ID Required); 50 US + DC + Canada Excl. Quebec, Age of Majority",
    frequency: "Enter Weekly",
    ends: "2027-01-17",
    url: "https://www.nba.com/id",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1041,
    title: "Best Buy Gamers Ultimate PlayStation Setup Sweepstakes",
    type: "sweepstakes",
    prizes: "100 Winners: Grand: PS5 Slim 1TB + Wolverine DualSense Controller, 27-in PlayStation QHD Monitor, PULSE Elevate Speakers + PULSE Elite Headset (ARV $1,454.95) + 24 \u00d7 PS5 Slim 1TB ($649.99 Each) + 75 \u00d7 Wolverine DualSense Controller ($84.99 Each; Total ARV $23,428.96; Free My Best Buy Account or Mail-In AMOE); 50 US + DC + Puerto Rico, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.bestbuy.com/site/sweepstakes/playstation-sweepstakes/pcmcat1792422515711.c",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1042,
    title: "DUA Brand Christmas & New Year Grand Giveaways",
    type: "sweepstakes",
    prizes: "161 Winners: 26 \u00d7 5g 24K Gold Bullion Bar (2/Day Through Dec 30) + 3 \u00d7 1-Ounce 24K Gold Bar (Entries Dec 31\u2013Jan 2) + 132 DUA Gift Cards Worth $12,000 Total ($500\u00d74, $250\u00d78, $100\u00d740, $50\u00d780; Register Free for 5 Entries + 1 Daily Login Entry, Gold Values Not Stated in Rules); US, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://theduabrand.com/pages/how-to-enter-christmas-new-year-grand-giveaways",
    hot: true,
    added: "2026-12-24",
  },

  {
    id: 1043,
    title: "Lotto.com Hawaii Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 6-Night Ocean View Stay for 2 at Four Seasons Resort Oahu at Ko Olina (ARV Approx. $10,000; Up to 50 Entries/Day Combined \u2014 Free Entry Form Linked on Official Page, No Ticket Purchase Needed; Travel Within 6 Months of Notification); Eligible States Only (Void NY), 21+ (Free Lotto.com Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-25",
    url: "https://support.lotto.com/hc/en-us/articles/45806454167191-What-is-the-current-Lotto-com-Sweepstakes",
    added: "2026-12-24",
  },

  {
    id: 1044,
    title: "Quick Hit Slots Gift Card Giveaway",
    type: "sweepstakes",
    prizes: "17 Daily Winners: $2,000 Digital Visa Gift Card Each (Total $34,000; One Winner per Daily Period Through Jan 7 at 2:59 AM CT; Free Daily In-Game Entry at Level 2+ or Free Online Registration Form in Official Rules); 50 US + DC, 21+ (Quick Hit Slots Player ID Required)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://quickhitslots.zendesk.com/hc/en-us/articles/44250402590743-Quick-Hit-Gift-Card-Sweepstakes-Official-Rules-December-2026-to-January-2027",
    added: "2026-12-24",
  },


  {
    id: 1046,
    title: "TCL CES 2027 TV Giveaway",
    type: "sweepstakes",
    prizes: "2 Winners: 65-in TCL QM8M TV (MSRP $2,999.99) + 65-in TCL QM6M TV (MSRP $1,299.99; Enter by Email Signup on Official CES Page by Jan 5 at 5:59 PM PT or Free Mail-In AMOE, Limit 1 Entry/Person); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://us.tcl.com/pages/ces",
    added: "2026-12-24",
  },

  {
    id: 1047,
    title: "Logitech G Snap & Grab Open World Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: Custom PS5 + ASTRO A50 X Headset (ARV $1,049.98) + 20 \u00d7 ASTRO A20 X Headset ($179.99 Each; Total ARV $4,649.78; Post Photo of What You're Playing on Your Gaming Setup with #SnapAndGrab + #Sweepstakes Tagging @LogitechG, or Email Entry \u2014 See Official Rules); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://gleam.io/t5hIu/snap-and-grab-open-world",
    added: "2026-12-24",
  },

  {
    id: 1048,
    title: "Winloot $10,000 Cash Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 Cash by Check (Enter up to 3 Times/Day; Must Activate Confirmation Email to Be Eligible); US incl. DC + Canada/Australia/New Zealand/South Africa, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.winlootsweepstakes.com/sweeps/$10kcash-sweeps-wlsweeps",
    added: "2026-12-24",
  },


  {
    id: 1050,
    title: "Universal Pictures Focker In-Law Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $150 Sur La Table Gift Card + $200 Visa Gift Card for Groceries (ARV $350; Limit 1 Entry/Day, up to 31 Total); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://cloud.email.universalpicturesathome.com/fockerinlaw_upheportal_sweeps_form",
    added: "2026-12-24",
  },


  {
    id: 1026,
    title: "Jackpot Party \u201cShopping Spree\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "22 Winners (1 per Day): $2,000 Shopping-Spree Credit Each for Light & Wonder Boutique Catalogue (Total ARV $44,000; No Cash Value, Unused Credit Forfeited; Free Online Form, Up to 50 Entries/Day); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://www.surveymonkey.com/r/JPSCxShoppingSpreeDec",
    hot: true,
    added: "2026-12-23",
  },

  {
    id: 1027,
    title: "Eddie Bauer Adventure Club \u201cRed Rocks and Roam\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Vacation for 4 at Club Wyndham Moab, UT + $2,000 Airline Credit + $1,000 Prepaid Mastercard + $1,000 Eddie Bauer Gift Card (ARV up to $9,000) + 12 Monthly $750 and 52 Weekly $250 Prepaid Cards (Total ARV $25,945; One Registration = 50 Entries, Free AMOE Available); 50 US + DC + Puerto Rico, 28+",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://getaways.eddiebaueradventureclub.com/redrockandroam",
    hot: true,
    added: "2026-12-23",
  },


  {
    id: 1029,
    title: "Regal Rewards \u201cFear of Superstitions Werwulf\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to New Orleans \u2014 Flights, 3-Night 4-Star Hotel with Breakfast, Private Swamp Boat Tour, Horseback Trail Ride, After Dark Tour, Dinner + $250 Spending Money (ARV $4,975; Free Email Entry Available, See Official Rules); 50 US + DC Excl. RI, 18+ (19 AL/NE, 21 MS)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://rewards.regmovies.com/",
    added: "2026-12-23",
  },

  {
    id: 1030,
    title: "Chillhouse \u201cThe Chill Jackpot\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Final Entry Period: 5 Holiday Chill Grand Prizes \u2014 NYC Trip for 2 with Flights, Hotel, Chillhouse Soho Spa Service + Dinner (ARV $3,900 Each) + $500 Gift Cards (Receipt Upload or Free Mail-In Entry, 1 Entry per Entry Period); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-01-21",
    url: "https://www.chillhouse.com/win",
    added: "2026-12-23",
  },

  {
    id: 1032,
    title: "Prudential \u201cRock the Championship\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2 Tickets to College Football Playoff National Championship in Las Vegas on Jan 25, 2027 + $1,000 Travel Check (ARV $3,200) + 20 Instant-Win Prudential Prize Packs (ARV $200 Each; One Entry = Drawing Entry + Instant Play); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-02",
    url: "https://www.rockthechampionship.com/",
    added: "2026-12-23",
  },


  {
    id: 1034,
    title: "USCCA December 2026 Daily Giveaway",
    type: "sweepstakes",
    prizes: "Daily Drawings: At Least 1 Prize per Day, MSRP $500\u2013$1,900 Each (No Firearms/Ammo; Free AMOE Entry Form Linked \u2014 No Membership or Purchase Required); US + DC Excl. NY, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-01",
    url: "https://www.deltadefense.com/offers/no-purchase-necessary-giveaway-entry?tID=5cf58f09b8bf2&fID=623e04a9d1f8a",
    added: "2026-12-23",
  },

  {
    id: 1035,
    title: "InstaSteam Cruise Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Cruise for 2, Standard Interior Cabin, Cruise Fare + Mandatory Taxes/Port Fees Included (ARV $1,000; Airfare to Port, Gratuities and Excursions Not Included; Free Entry Is Mail-In Only per Official Rules, Max 20 Entries); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.instasteampod.com/lowes/",
    added: "2026-12-23",
  },

  {
    id: 1036,
    title: "Michelob Ultra Slopeside 26-27 Sweepstakes",
    type: "sweepstakes",
    prizes: "Period 2 (Dec 1\u2013Feb 28): 10 Winners, Pair of Skis + Ski Suit Each (ARV $674 Each; Earlier Grand-Prize Period Ended Nov 30, Travel/Lodging Not Included); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://www.michelobultra.com/superioraccess/slopeside26",
    added: "2026-12-23",
  },


  {
    id: 1012,
    title: "Philadelphia Eagles Super Bowl LXI Trip Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Super Bowl LXI in Inglewood, CA on Feb 14, 2027 \u2014 Round-Trip Coach Airfare, 3 Hotel Nights, Ground Transportation + 2 Game Tickets (ARV $15,000); US + DC Excl. NY/FL/RI, 21+",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://forms.philadelphiaeagles.com/f/superbowllxisweepstakes",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1013,
    title: "Always Discreet Walmart Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Tickets to Super Bowl LXI on Feb 14, 2027 in Inglewood, CA + 3 Hotel Nights + $5,000 E-Check Toward Travel (ARV $12,950; Airfare Not Included, Free Email AMOE Available); 48 Contiguous US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-22",
    url: "https://www.alwaysdiscreetwalmartsweepstakes.com/",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1014,
    title: "Hormel Foods \u201cProtein Fuels America Big Game\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Ultimate Football Watch Party \u2014 65-Inch TV, Watch-Room Makeover, Caterer, Decorations + $2,500 Cash, or $10,000 Cash Option (ARV $10,000) + 5 \u00d7 $500 and 100 \u00d7 $100 Gift Cards (Total ARV $22,500; Watch-Party Photo Required, Not Judged); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-02-13",
    url: "https://www.proteinfuelsamerica.com/",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1015,
    title: "Casey\u2019s and Dr Pepper \u201cFansville Tuition\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $20,000 Tuition Prize Each (Total $100,000; Free Email Entry Available, No Purchase Necessary); AR/IN/IL/IA/KS/KY/MI/MO/MN/NE/ND/OH/OK/SD/TN/TX/WI Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.kdppromotions.com/caseys",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1016,
    title: "smartwater \u201cElevation Summit\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: 4-Day/3-Night Trip for 2 to smartwater x Pvolve Event in Los Angeles \u2014 Airfare, Premium Hotel, 2 Event Tickets, Celebrity Meet-and-Greet, $200 Ground-Transportation Gift Card + $500 Spending-Money Check (ARV $5,000) + 20 First-Prize Event Tickets (Southern California ZIPs Only); 50 US + DC, 18+ (Free Coca-Cola Account Required)",
    frequency: "Enter Daily",
    ends: "2027-01-11",
    url: "https://www.coca-cola.com/us/en/offerings/smartwater/wellness-summit-pvolve-sweepstakes",
    hot: true,
    added: "2026-12-22",
  },

  {
    id: 1017,
    title: "NOLA Culinary Delights 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3 Nights at Warbler Hotel New Orleans + Meals for 2 at Eight New Orleans Restaurants + $500 Prepaid Visa Gift Card + Airport/Hotel Ground Transportation (Total ARV $4,025; Airfare Not Included, Travel Mar 7\u2013May 31, 2027); 48 Contiguous US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-24",
    url: "https://www.neworleans.com/cd27/",
    added: "2026-12-22",
  },

  {
    id: 1018,
    title: "Rold Gold \u00d7 2027 NHL Stadium Series Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Arlington, TX for 2027 Navy Federal Credit Union NHL Stadium Series on Feb 20, 2027 \u2014 Airfare, 2 Hotel Nights, 2 Game Tickets, Feb 19 Practice-Session Experience + $500 Check (ARV up to $3,700; Instagram Entry: Follow @rold.gold, Like + Comment); 50 US + DC, 18+ (19 AL/NE)",
    frequency: "Enter Once",
    ends: "2027-01-24",
    url: "https://www.instagram.com/rold.gold/",
    added: "2026-12-22",
  },

  {
    id: 1019,
    title: "SiriusXM \u201cPhoebe Bridgers The Lost Tour 2027\u201d Contest",
    type: "sweepstakes",
    prizes: "1 Winner: Round-Trip Coach Air for 2 to Miami, FL + 2 Hotel Nights + 2 Premium Tickets to Phoebe Bridgers Apr 24, 2027 at Kaseya Center + Autographed Vinyl (ARV $3,500); US + DC + Puerto Rico, 21+ (Current SiriusXM Subscriber on/before Dec 6, 2026 Required)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.siriusxm.com/phoebebridgers2027",
    added: "2026-12-22",
  },

  {
    id: 1020,
    title: "RYZE \u201cVIP Giveaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "18 Winners: Grand: Mushroom Hut Getaway for 2, 3 Nights + $2,000 Travel Allowance (ARV $3,565) + 2 \u00d7 Mini Fridge, 1-Year Supply + $500 Target Gift Card ($1,746 Each), 5 \u00d7 VIP Merch Box + 3-Month Supply, 10 \u00d7 Limited-Edition 12-Pack (Total ARV $8,382); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://shop.ryzesuperfoods.com/giveaway",
    added: "2026-12-22",
  },

  {
    id: 1021,
    title: "Reese Specialty Foods \u201cHoliday Getaway\u201d Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "1 Winner: Reese Specialty Foods Products, Apple MacBook Neo, Beis Carry-On Suitcase + Weekender Bag, Bagsmart Packing Cubes + Silk Eye Mask (ARV $1,098); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://reesespecialtyfoods.com/reese-holiday-getaway-sweepstakes/",
    added: "2026-12-22",
  },

  {
    id: 1000,
    title: "Athletic Brewing \u201cAthletic Adventure\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2 Trek FX+ 2 Midstep E-Bikes + $10,000 Travel Credit + 2 National Parks Passes, Helmets, Saddle Bags, Multi-Tool, Cooler + up to $200 Apparel (ARV $16,232.94); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://athleticbrewing.com/pages/athletic-adventure-sweeps",
    hot: true,
    added: "2026-12-21",
  },


  {
    id: 1002,
    title: "Garage Beer \u201cTickPick Sweeps 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $10,000 TickPick Gift Card (ARV $10,000; No Alcohol Awarded); US, 21+",
    frequency: "Enter Once",
    ends: "2027-02-08",
    url: "https://drinkgaragebeer.com/tickpicksweeps2027/",
    hot: true,
    added: "2026-12-21",
  },

  {
    id: 1004,
    title: "Kosmos \u201cStargazing Escape\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: 3 Grand: 2 Nights (Sun\u2013Thu) Stargazing Villa for up to 2 + 2 Stargazing Tour Seats (ARV $1,448 Each) + 1 Second: Astro-Portrait Session for 2 + 2 Prints (ARV $449; Total ARV $4,793); US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-28",
    url: "https://kosmosresort.com/",
    added: "2026-12-21",
  },

  {
    id: 1006,
    title: "Visit PA \u201cWinter Getaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: 2-Night Stay at The Grandeur Estate, Greensburg, PA for 2 + Fallingwater Visit, 2 Tickets to a 2027\u201328 Steelers Game, Hall of Honor Museum Passes + Signed Steelers Merch + 2 Runners-Up: Signed Steelers Merch + PA Experience Tickets (ARV Not Stated; Airfare Not Included); US Excl. FL/NY/RI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://pagamedayforyinz.com/",
    added: "2026-12-21",
  },




  {
    id: 984,
    title: "Demain \u201cParis for Two\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3 Nights at 4-Star Paris Hotel for 2 + Round-Trip Economy Airfare + L'Ovale 14K Gold Diamond Pendant Necklace (US ARV $4,400); 50 US + DC, 18+ (19+ AL/NE, 21+ MS; Also Canada/UK/France)",
    frequency: "Enter Once",
    ends: "2027-05-30",
    url: "https://demaindiamonds.com",
    hot: true,
    added: "2026-12-20",
  },




  {
    id: 983,
    title: "Disney+ Perks \u201cStraight from the Set\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: Only Murders in London Prize Pack \u2014 Autographed Episode 601 Script, Charles Hat, Oliver Scarf, Teacup Set + More (ARV $220 Each; Total ARV $1,320); 50 US + DC, 18+ (Free Mail-In AMOE Available)",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://perks.disneyplus.com",
    added: "2026-12-20",
  },






  {
    id: 969,
    title: "Primals “Bora Bora” Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners (1/Monthly Round): 6-Day/5-Night Trip for 2 to St. Regis Bora Bora Resort, Airfare, Transfers, Daily Breakfast + $500 (ARV $11,425 Each; Total ARV $34,275); 50 US + DC, 18+ (19+ AL/NE; Free Daily Entry = 45 Entries)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://primals.shop/pages/sweepstakes",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 970,
    title: "adidas “Anthony Edwards 3 Collectors' Experience” Sweepstakes",
    type: "sweepstakes",
    prizes: "5,800 Winners: 1,900 × Anthony Edwards 3 Fantastic 4 Shoes ($130) + 1,300 × Avengers Funko ($15) + 2,600 × Topps Marvel Promo Cards ($50; Total ARV $396,500); 50 US + DC, 13+ (Free Entry via Official Rules Page)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://adidasxmarvel.com/official-rules",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 971,
    title: "DICK'S Credit Card “Ultimate Golf Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners: Grand: 3-Night Trip for 2 to 155th Open, St. Andrews, Scotland, July 2027 + $500 DICK'S Card + $500 Mastercard Prepaid + $5,000 Tax Check (ARV $28,532) + 5 × $500 + 15 × $100 DICK'S Gift Cards (Total ARV $32,532); 48 Contiguous US + DC, Age of Majority (Free Mail-in Entry, 2 Entries/Mailing, No Limit)",
    frequency: "Enter Once",
    ends: "2027-01-09",
    url: "https://www.dickscreditcardsweeps.com/",
    hot: true,
    added: "2026-12-19",
  },

  {
    id: 976,
    title: "Avon “Your Year, Your Glow” Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: Avon Beauty Bundle, 24 Products, Skincare, Makeup, Fragrance + Jewelry (ARV $562 Each; Total ARV $2,248); 50 US + DC, 18+ (Click Sweepstakes Link on Avon Site)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.avon.com",
    added: "2026-12-19",
  },


  {
    id: 978,
    title: "Pull-Ups “Ready When You Are” Potty Training Sweepstakes",
    type: "sweepstakes",
    prizes: "21 Winners (3/Monthly Drawing): 3-Month Supply of Pull-Ups, ~360, + Huggies Large Pack (ARV $250 Each; Total ARV $5,250); 50 US + DC, 18+, Parent/Grandparent/Guardian of Child Under 5",
    frequency: "Enter Monthly",
    ends: "2027-05-31",
    url: "https://www.pull-ups.com/en-us/sweepstakes",
    added: "2026-12-19",
  },

  {
    id: 979,
    title: "SiriusXM “Alex Warren 2027 Tour” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: VIP Trip for 2 to Alex Warren in Orlando, FL, Apr 10, 2027, Airfare, 2-Night Hotel + Early Entry VIP Packages (ARV $3,500); US/DC/PR, 21+, Active SiriusXM Subscriber/Trial as of Dec 15, 2026",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.siriusxm.com/alexwarrentour",
    added: "2026-12-19",
  },


  {
    id: 981,
    title: "White Claw Hard Seltzer SURGE “Rideshare” Sweepstakes",
    type: "sweepstakes",
    prizes: "9 Winners: Grand: $2,000 Rideshare e-Gift Card + 8 × $200 Rideshare e-Gift Cards (Total ARV $3,600); 50 US + DC, 21+ (Free Shore Club Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.whiteclaw.com/sweepstakes/wcsurgeride27",
    added: "2026-12-19",
  },

  {
    id: 982,
    title: "Golf Stay and Plays “Ultimate Streamsong Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Streamsong Golf Trip for 2, Rounds + Lodging, Cobra Driver, YETI Tumbler, Golf Pride Grips + $200 Ship Sticks Card (Value $4,000); US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://golfstayandplays.com/trip-ideas/",
    added: "2026-12-19",
  },


  {
    id: 954,
    title: "Credit Karma \u201cSuperbloom\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners Share $125,000 Cash: 1 Grand $100,000 + 4 Platinum \u00d7 $5,000 + 5 Gold \u00d7 $1,000 (Check/EFT); US + DC Excl. FL/NY, 18+ (Free Weekly Email Entry or Financial Garden)",
    frequency: "Enter Weekly",
    ends: "2027-01-11",
    url: "https://www.creditkarma.com/lp/superbloom-sweepstakes",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 955,
    title: "Backcountry \u201cWinter Wonderland\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Night Snowpine Villa Stay near Deer Valley, UT for up to 12 ($51,000) + Cardiff Goat Skis, 2026/27 Mountain Collective Pass, BGA Cottonwoods Kit + $1,000 Travel Stipend (Total ARV $54,506.95); 50 US + DC Excl. NY/FL, 25+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.backcountry.com/campaign/the-goat-turns-30",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 956,
    title: "Cash App \u201cStreaks\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "19,012 Winners Across 2 Drawings: 2 \u00d7 $5,000 + 10 \u00d7 $1,000 + 19,000 \u00d7 $20 Cash (Total ARV $400,000); 50 US + DC Excl. NY/FL, 18+ (Free Entry Form, 1 per Drawing Window; $Cashtag Required)",
    frequency: "Enter Monthly",
    ends: "2027-01-24",
    url: "https://docs.google.com/forms/d/e/1FAIpQLSeHB8U8IkuR7bUlvxeClrrY8eV2oVFLE5xaKCNtEYRQzhK2cQ/viewform",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 957,
    title: "Disney+ Perks \u201cSeason Sailing\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4-Night Disney Cruise Line Vacation Aboard Disney Believe for Winner + up to 3 Guests — Airfare, Pre-Cruise Hotel, Stateroom, Meals, Gratuities + $4,663.63 Tax Gross-Up (ARV $17,581.59); 50 US + DC, 18+ (Disney+/ESPN/Hulu Login or Free Mail-In)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://perks.disneyplus.com",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 958,
    title: "SiriusXM \u201cTake Me to the 2027 CFP\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Las Vegas for 2027 CFP National Championship (Jan 25, 2027, Allegiant Stadium) — Airfare, 3 Hotel Nights, 2 Game Tickets + Hospitality (ARV $11,000); US/DC/PR, 21+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.siriusxm.com/cfp2027",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 959,
    title: "Fortune\u2019s Ultimate Slots \u201cNew Year\u2019s\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: 46 Daily \u00d7 $2,027 Visa Gift Cards + 5 Task Prizes incl. iPhone 18 Pro 256GB ($1,199) & $1,500 Visa Gift Card (Total ARV $98,691); 50 US + DC & Canada Excl. Quebec, 21+ (Free Game Account or Email Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.fortunesultimateslots.com/sweepstakes/",
    hot: true,
    added: "2026-12-18",
  },
  {
    id: 960,
    title: "TGL Golf \u201cThe Clear Shot\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "6 Winners: Grand 3-Night Palm Beach Gardens, FL Trip for up to 4 (Feb 22\u201324, 2027) — Airfare, Amrit Ocean Resort, 4 TGL Match Tickets with Hospitality (ARV $14,000) + 5 Weekly TGL Prize Packs (Total ARV $15,600); 48 Contiguous US + DC, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-17",
    url: "https://tglgolf.com/engage/clear-shot-sweeps",
    added: "2026-12-18",
  },

  {
    id: 963,
    title: "Disney+ Perks \u201cWWE Royal Rumble\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 3-Day/2-Night Trip for 2 to Phoenix/Glendale, AZ (Feb 5\u20137, 2027) — Airfare, Hotel, 2 WWE Royal Rumble Tickets (Feb 6) + $100 Cash (ARV $3,900); 50 US + DC, 18+ (Disney+/ESPN/Hulu or Free Email Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://perks.disneyplus.com",
    added: "2026-12-18",
  },

  {
    id: 965,
    title: "Colorado PGA \u201cFree Golf for a Year\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 11 Twosome Certificates at Colorado Courses ($3,065) + GOLFTEC Custom-Fit Driver, Rangefinder Package, Vice Golf Balls, Maui Jim & TRUE Linkswear Gift Cards (Total ARV $5,160); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://www.coloradopga.com/free-golf-2027",
    added: "2026-12-18",
  },

  {
    id: 967,
    title: "BuzzBallz \u201cSip & Send Holiday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "600 Winners: 5 Grand BuzzBallz Igloo-Style Pop-Up Tents ($999.99 Each) + 400 Holiday Ornaments + 195 Earmuffs (Total ARV $10,534); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://www.buzzballzholiday.com",
    added: "2026-12-18",
  },

  {
    id: 940,
    title: "The V Foundation \u201cVictory Challenge\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 4 Tickets to Super Bowl LXI (Feb 14, 2027, SoFi Stadium) + 4 Disneyland 1-Day Park Hopper Tickets + 2 Hotel Rooms for 3 Nights + 4 ESPN Tailgate Tickets (ARV $34,200; Airfare Not Included); US, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://espnsweeps.v.org/",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 942,
    title: "COSEQUIN \u201cWestminster Dog Show\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: 2 Tickets to 2027 Westminster Dog Show Evening Judging (Feb 1\u20132, 2027) + $2,000 Travel/Accommodations/Meals Stipend (ARV $2,400 Each; Total ARV $4,800); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://contact.mynutramaxlabs.com/champions-trust-2027",
    added: "2026-12-17",
  },
  {
    id: 944,
    title: "NBA All-Star Voting Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 6-Day/5-Night Trip for 2 to NBA All-Star 2027 in Phoenix, AZ (Feb 17\u201322, 2027) — Airfare, Hotel + 2 Tickets to Select All-Star Events incl. All-Star Game (ARV $12,000); 50 US + DC & Canada excl. Quebec, Age of Majority (Free NBA ID Required)",
    frequency: "Enter Daily",
    ends: "2027-01-19",
    url: "https://www.nba.com/vote",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 945,
    title: "PorkRinds.com \u201cIt\u2019s Crunch Time 2027\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand Winner: 12-Month Supply of Southern Recipe Pork Rinds + Choice of Trip for 2 to Pro Football Championship in Atlanta (ARV $39,170.03) OR $10,000 Cash + Rinds (ARV $10,395.28); 45 Contiguous US + DC, 21+ (Void AK/HI/FL/NY/RI)",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.porkrinds.com/pages/porkrindappreciationday",
    hot: true,
    added: "2026-12-17",
  },
  {
    id: 946,
    title: "Corona \u201cBaywatch\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "51 Winners: Corona/Baywatch Beach Bundle — Towel, Tote, Hoodie, Swimsuit, Windbreaker & More (ARV $500 Each); Grand Also Gets Cast-Signed Baywatch Poster (Total ARV $25,500); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-03-15",
    url: "https://www.coronausa.com/pages/baywatch",
    added: "2026-12-17",
  },

  {
    id: 950,
    title: "SiriusXM Fall Out Boy Contest",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Trip for 2 to Los Angeles — Airfare, 2-Night Hotel, 2 Premium Tickets to Fall Out Boy at Dodger Stadium (Aug 21, 2027), Meet & Greet Passes + VIP Lounge Package (ARV $3,500); US/DC/PR, 21+ (SiriusXM Subscriber)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.siriusxm.com/fobtour2027",
    added: "2026-12-17",
  },
  {
    id: 951,
    title: "SiriusXM Ella Langley Contest",
    type: "sweepstakes",
    prizes: "1 Grand Winner: Trip for 2 to Nashville, TN — Airfare, 2-Night Hotel, 2 VIP Tickets to Ella Langley (May 6, 2027, Bridgestone Arena) + Signed Merch (ARV $3,500); US/DC/PR, 21+ (SiriusXM Subscriber)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.siriusxm.com/ellatour",
    added: "2026-12-17",
  },

  {
    id: 926,
    title: "MSI \u201cThe Gingerbread House\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "26 Winners: MSI Modern 15 F1M Laptop ($815), MPG 322URX QD-OLED Monitor ($802), GeForce RTX 5060 Ti GPU ($849), 20 \u00d7 Liberator GP12 + Chameleon Light Bundle ($350 Each) + 3 \u00d7 Holiday Gift Pack ($185 Each); Worldwide, 18+ (Excl. Thailand, Italy, Turkey, China, Russia, Belarus & Sanctioned Regions)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://www.msi.com/Landing/2026-merry-christmas",
    added: "2026-12-16",
  },
  {
    id: 927,
    title: "Matcha \u201cWin a Year of Free Matcha\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "23 Winners: 3 Grand: 12 \u00d7 80g First Harvest Matcha Tins (ARV $948 Each) + 20 Runner-Up: Ceremonial Grade Sampler + Matcha Energy Bars Box (ARV $100.99 Each; Total ARV $4,863.80); US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://matcha.com/pages/win-a-year-of-matcha",
    added: "2026-12-16",
  },
  {
    id: 928,
    title: "uDiscover Music \u201cBest of\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 10 Vinyl & Box Sets incl. The Beatles Rubber Soul Special Edition, KISS Destroyer 50th Anniversary, Amy Winehouse Back To Black 20, Jackson 5 Christmas Album & Smashing Pumpkins Gish 35th Anniversary; US, 18+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://www.udiscovermusic.com/competitions/best-of-2026-giveaway/",
    added: "2026-12-16",
  },
  {
    id: 929,
    title: "Kendra Scott \u201cLonghorn Loyalty\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "34 Winners: Texas Longhorns Tickets, Kendra Scott Jewelry & Experiences incl. Diamonds & Galentine\u2019s Date Night (ARV $2,100; Total ARV $11,150); US, 18+ (Void FL, NY, RI)",
    frequency: "Enter Once",
    ends: "2027-05-09",
    url: "https://texaslonghorns.com/sports/2026/9/24/kendrascott",
    added: "2026-12-16",
  },
  {
    id: 934,
    title: "Atlantic Union Bank \u201cFinancial Insomnia\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: $10,000 Cash Each (Total ARV $20,000); VA, MD, NC & DC Only, 18+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://aubhelpsyousleep.com/",
    hot: true,
    added: "2026-12-16",
  },

  {
    id: 105,
    title: "Ford “Tailgate” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Ford F-150 Lariat w/ PowerBoost Hybrid V6 (MSRP $71,355; Optional NFL Team Wrap ARV $10,000) + 2 First Prizes: Trips for 2 (Dallas Cowboys Game Trip ARV up to $5,000; Detroit Lions Munich Game Trip); 50 US + DC, 18+ with Valid US Driver’s License",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://cowboysfordtailgate.com/login",
    hot: true,
    added: "2026-10-12",
  },

  {
    id: 109,
    title: "Discover Puerto Rico “Hunt for Love Trip of a Lifetime” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Night Puerto Rico Getaway for 2 — Roundtrip Airfare, 1-Bedroom Oceanfront Suite at La Concha Resort, Daily Breakfast + Dinner for 2, Toro Verde Adventure Park + 2 × $100 Dining Certificates (ARV $4,900); 50 US, 18+ (Excl. PR & Territories)",
    frequency: "Enter Once",
    ends: "2027-01-25",
    url: "https://discoverpuertorico.com/hunt-for-love",
    added: "2026-10-12",
  },

  {
    id: 112,
    title: "BHG $25K Fall Sweepstakes",
    type: "sweepstakes",
    prizes: "$25,000 Check (ARV $25,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.bhg.com/25kFall26",
    hot: true,
    added: "2026-10-13",
  },


  {
    id: 132,
    title: "Work Sharp “Win Andy’s Truck” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Used 2020 Pickup Truck + $10,000 Cash + Outdoor Gear Package (Exo Pack, Vortex Binoculars, Tactacam, Gift Cards, Coolers; ARV $58,715) + 14 Weekly Prize Packages; 50 US, 18+",
    frequency: "Enter Weekly",
    ends: "2027-01-31",
    url: "https://worksharptools.com/pages/sweepstakes",
    hot: true,
    added: "2026-10-14",
  },



  {
    id: 162,
    title: "NRA “Win This Truck” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Winner’s Choice of 2026 Dodge Ram 1500 Laramie, 2026 Ford F-150 Lariat, or 2026 Chevy Silverado 2500 (VRV $70,000 or $70,000 Cash) + Choice of Adventure Prize (VRV $15,000 or $15,000 Cash) + $25,000 Cash (Total VRV $110,000) + 10 × $1,000 Fast Entry Prizes; 50 US, 21+ (Void in MN, MT, WA)",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://trucksweepstakes.nra.org/Enter",
    hot: true,
    added: "2026-10-16",
  },








  {
    id: 206,
    title: "Lowe’s “Lowe’s x Cleveland Browns” Sweepstakes",
    type: "sweepstakes",
    prizes: "101 Winners: Grand: $10,000 Lowe’s Gift Card + Browns Helmet Signed by Joel Bitonio + Kobalt Browns Mini Toolbox + 46″ Kobalt Browns Workbench; (100) First Prizes: $10 Lowe’s E-Gift Cards; 50 US + DC, 18+ (Free MyLowe’s Rewards Account)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.lowes.com/events/register/nfl-cleveland-browns-event",
    added: "2026-10-19",
  },















  {
    id: 252,
    title: "Redline Society RS61 Twin Turbo F-150 Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Twin Turbo Ford F-150 (5.0L Coyote V8, 1,300+ WHP, MSRP ~$90,000) + $30,000 Cash Check (Total ARV $120,000); 50 US + DC, 18+ (No Purchase Necessary \u2014 Free Entry Path per Official Rules)",
    frequency: "Enter Once",
    ends: "2027-01-07",
    url: "https://redlinesociety.com/giveaways/rs61-twin-turbo-f150",
    hot: true,
    added: "2026-10-22",
  },



  {
    id: 268,
    title: "Visit Orlando Win an Orlando Family Vacation Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night Walt Disney World Trip for 4 \u2014 4 \u00d7 $250 Frontier Flight Vouchers, 3 Nights at a Moderate Disney Resort Hotel, 4 \u00d7 4-Day Park Hopper Tickets (ARV $4,950); 48 Contiguous US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://www.visitorlando.com/win-a-trip/",
    added: "2026-10-23",
  },


  {
    id: 270,
    title: "Michelob Ultra Greenside Pass 2026 Sweepstakes",
    type: "sweepstakes",
    prizes: "Entry Period 4: (1) Custom Golf Club Fitting + Golf Clubs, Round of Golf for 4 at a TPC Course + 1-Yr 18 Birdies Subscription (ARV $4,900); (5) Grab & Go Golf Kits + 1-Yr 18 Birdies Subscription (ARV $89.14 Each; Total ARV $21,369); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.michelobultra.com/superioraccess/greenside26",
    added: "2026-10-23",
  },


  {
    id: 280,
    title: "Renewal by Andersen \u201cRenew Your Home\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "(4) Grand: $25,000 Gift Certificates Each Toward Renewal by Andersen Products + Installation (Total ARV $100,000); 50 US (Excl. HI) + DC + BC/Ontario, Age of Majority (Retailer-Served Areas Only)",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://renewyourhome.featuredpromo.com/",
    added: "2026-10-24",
  },

























  {
    id: 336,
    title: "MSC Cruises \u201cHoliday, and Make It Grand\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Up to 7 Guests: 7-Night Cruise Aboard MSC World Atlantic in the Grand Hamptons Villa, Valid One Year from Jan 2028 (ARV $30,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-21",
    url: "https://www.msccruisesusa.com/grand-hamptons-villa-sweepstakes",
    hot: true,
    added: "2026-10-29",
  },










  {
    id: 357,
    title: "Tourism Whistler \u201cGo Bigger in Whistler\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 6-Night Trip for 2 to Whistler, British Columbia \u2014 Round-Trip Airfare, 6 Nights at The Westin Resort & Spa Whistler, 3-Day Lift Tickets, Ski/Snowboard Rentals, Dawn Patrol Heli-Skiing, Sightseeing Tour + Dinners (Approx. Value $14,000); US, 18+ (Excl. FL & NY)",
    frequency: "Enter Once",
    ends: "2027-05-05",
    url: "https://www.whistler.com/winter-contest/",
    added: "2026-10-31",
  },
























  {
    id: 422,
    title: "Pepsi \u201cTake Flight with Pepsi\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Grand: Super Bowl LXI Trip for 2 (Feb 12\u201315, 2027, Inglewood, CA; ARV Up to $11,400) + 30 Weekly $200 NFLShop.com E-Gift Cards + 10 JetBlue Travel Certificate Packs (2 Certificates Each, $500/Pack; Total ARV $22,400); 50 US + DC, 18+ (19+ AL/NE)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://takeflightwithpepsi.com",
    hot: true,
    added: "2026-11-06",
  },


  
  {
    id: 425,
    title: "Starbucks Customer Experience Sweepstakes 2026",
    type: "sweepstakes",
    prizes: "Up to 1,200 Grand Prizes (100 Per Monthly Entry Period): $100 Starbucks Gift Cards Each (Total ARV $120,000); 50 US + DC, 18+",
    frequency: "Enter Monthly",
    ends: "2027-09-30",
    url: "https://starbucks-survey2.promo.eprize.com/register",
    added: "2026-11-06",
  },


  
  {
    id: 436,
    title: "Disney Imagination Campus \u201c2027 Teachers\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Winners: 4-Day/3-Night Walt Disney World Trip for 2 \u2014 RT Coach Airfare, 3-Night Resort Stay, 2 \u00d7 3-Day Park Hopper Tickets, $200 Disney Gift Card + $1,250 Tax Check (ARV $5,000 Each; Total ARV $75,000); 50 US + DC + PR, 21+ (Full-Time K-12 Teachers Only)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://www.disneycampus.com/disneyteacherssweepstakes",
    hot: true,
    added: "2026-11-07",
  },


  {
    id: 438,
    title: "Terry\u2019s Chocolate \u201cRitual to Remember\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to a City in Europe \u2014 RT Coach Airfare, 4 Days/3 Nights Hotel + $500 Spending Cash (ARV $4,999); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://ritualtoremember.terryschocolate.com",
    added: "2026-11-07",
  },



  {
    id: 441,
    title: "SoFi \u201cMortgage Payoff\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Payment of Up to $500,000 Toward Winner\u2019s Primary Mortgage Balance (Lesser of $500,000 or Current Balance); 50 US + DC, 18+ (Must Have Existing Mortgage; Free AMOE via SoFi Coach Property Tracking)",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.sofi.com/mortgagesweeps/",
    hot: true,
    added: "2026-11-07",
  },



  {
    id: 455,
    title: "My Best Buy Rewards $1,000 Giveaway",
    type: "sweepstakes",
    prizes: "10 Winners: $1,000 in My Best Buy Rewards Certificates each (10 \u00d7 $100 certificates; Total ARV $10,000); 50 US + DC + PR, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-30",
    url: "https://www.bestbuy.com/MyBestBuyCertSweeps",
    hot: true,
    added: "2026-11-08",
  },





  
  {
    id: 466,
    title: "Jim Beam \u201cHit The Beam\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "110 Winners: (90) Regular-Season: 85-Inch TV Each (ARV $1,000 Each); (20) Playoff: 85-Inch TV + $5,000 LoveSac Gift Card + Jim Beam Wall Clock, Neon Sign & Tabletop Keg/Drink Tower (ARV $6,245 Each; Total ARV $214,900); US incl. DC, 21+",
    frequency: "Enter Once",
    ends: "2027-02-14",
    url: "https://www.hitthebeam.com",
    added: "2026-11-09",
  },


  

  {
    id: 470,
    title: "HGTV \u201cHome for the Holidays\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $5,000 Cash; US, 18+ (Also Enterable Daily on FoodNetwork.com for an Additional Entry)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.hgtv.com",
    added: "2026-11-09",
  },








  





  
  
  

  {
    id: 503,
    title: "Hilton Grand Vacations Jackpot Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Deluxe Vacation for 2 — Winner’s Choice of Hawaii, Las Vegas or Orlando (ARV $18,600; $10,000 Cash Alternative) + 12 Monthly Prizes: 3 Nights Hilton Hotel + 250,000 Hilton Honors Points + $500 Spending Money (ARV $1,825 Each); 50 US + DC + PR + GU + VI, 25+",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.hiltongrandvacations.com/lp/sweepstakes",
    hot: true,
    added: "2026-11-11",
  },


  
  {
    id: 507,
    title: "Maverick “Rhythm and Flow” Sweepstakes",
    type: "sweepstakes",
    prizes: "31 Winners: Grand: $15,000 Check + 10 × $500 Virtual Prepaid Cards + 20 × $250 Virtual Prepaid Cards (Total ARV $25,000); 50 US (Excl. MA & MI) + DC, 21+ (Smokers; Free Age-Verified Account)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.maverickcigarettes.com/RHYTHMANDFLOW",
    hot: true,
    added: "2026-11-11",
  },





























  


  {
    id: 565,
    title: "HGTV \u201cHoliday Dough\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check (ARV $5,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://www.hgtv.com/sweepstakes/holiday-dough",
    added: "2026-11-16",
  },

  {
    id: 566,
    title: "TLC / Food Network \u201cSeason to Shine\u201d Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Check (ARV $5,000); 50 US + DC, 21+ (Also Enterable at FoodNetwork.com \u2014 Same Drawing)",
    frequency: "Enter Daily",
    ends: "2027-01-07",
    url: "https://tlc.com/sweepstakes/",
    added: "2026-11-16",
  },

  {
    id: 567,
    title: "The Little Potato Company \u201cLittle Holiday Happiness\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "30 Winners: 15 US \u00d7 $1,000 Grocery Store Gift Card (Winner Picks Store) + 15 Canadian \u00d7 $1,000 CAD (Total US ARV $15,000); 50 US + DC + Canada, 18+ (Void PR, Guam, USVI)",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://www.littlepotatoes.com/holiday-happiness/",
    added: "2026-11-16",
  },


  {
    id: 569,
    title: "American Airlines \u201cLonghorn Perks\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: 2-Night Trip for 2 to Nashville \u2014 Texas Longhorns vs. Vanderbilt: Hotel, RT Airfare, Game Tickets + $200 Cash (ARV $2,300); US, 18+ (19+ AL/NE; Free AAdvantage Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-01-22",
    url: "https://www.aa.com/longhornsperks",
    added: "2026-11-16",
  },






  {
    id: 587,
    title: "Choice Hotels “Choice Privileges” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hawaii/Las Vegas/Orlando 7-Night Trip for 2 + 2M Points (ARV $19,400) or $10,000 Cash; 12x Monthly Vacation Package (ARV $1,525); 50 US + DC, PR, GU, VI, 25+ (Free Choice Privileges Membership Required)",
    frequency: "Enter Once",
    ends: "2027-04-30",
    url: "https://www.bluegreenvacations.com/lp/choicesweepstakes",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 588,
    title: "Jordan’s Furniture “Winter Wishes” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $10,000 Jordan’s Furniture Gift Card + Personalized In-Home Design Services (ARV $10,000); CT, MA, ME, NH, NJ, NY, RI, VT, 18+, Must Live Within Delivery Radius",
    frequency: "Enter Once",
    ends: "2027-01-01",
    url: "https://www.jordanssweeps.com",
    hot: true,
    added: "2026-11-17",
  },

  {
    id: 589,
    title: "Honda “Bring Home the Braap” CRF450R Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2027 Honda CRF450R Motorcycle (ARV $10,099); 50 US + DC (excl. RI, NY, FL), 18+",
    frequency: "Enter Once",
    ends: "2027-05-16",
    url: "https://powersports.honda.com/crf450rbringhomethebraapsweepstakes",
    hot: true,
    added: "2026-11-17",
  },








  {
    id: 629,
    title: "Ole Smoky \u201cGrammy Museum After Party Flyaway\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for Winner + 3 Guests to Los Angeles for the Grammy Museum\u2019s Grammy Awards After Party \u2014 Round-Trip Coach Airfare for 4, 2 Hotel Nights (2 Rooms), Ground Transport, $150 Rideshare Credits + Four $150 Visa Gift Cards + 4 After-Party Tickets (ARV $7,500); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://roadshow.olesmoky.com/",
    hot: true,
    added: "2026-11-20",
  },

  {
    id: 630,
    title: "Bravo Insider \u201cWatch What Happens Live Audience Experience\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Trip for Winner + Guest to NYC \u2014 Round-Trip Airfare, 3-Night Hotel, Airport Transfers, $500 Spending Money + Attend a Live Taping of Watch What Happens Live with Andy Cohen (ARV $4,800); 50 US + DC, 21+ (Free Bravo Insider Membership)",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://www.bravotv.com/bravo-insider-watch-what-happens-live-with-andy-cohen-sweepstakes-2026",
    added: "2026-11-20",
  },




  {
    id: 638,
    title: "Electrolit \u201cHoliday Hydration\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "210 Winners: (10) Grand: Two $500 The North Face Gift Cards Each (ARV $1,000 Each) + (200) First: Electrolit Beanies (ARV $18 Each; Total ARV $13,600); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://hydrateandwin2026.com",
    added: "2026-11-21",
  },





  {
    id: 655,
    title: "Toyota “Gameday Giveaways” Sweepstakes",
    type: "sweepstakes",
    prizes: "1,349 Winners: Grand — Choice of New 2026/2027 Toyota (Up to $86,135 MSRP) + $30,000 Check (ARV $116,135) + Super Bowl LXI & LXII Trips for 2, NFL Game Trips, Autographed Jerseys, Gift Cards (Total ARV $474,135); 50 US + DC, 18+ (1 Entry per Entry Period — 22 Periods Across the Season)",
    frequency: "Enter Weekly",
    ends: "2027-02-14",
    url: "https://toyotasgamedaygiveaways.com",
    hot: true,
    added: "2026-11-23",
  },






  {
    id: 665,
    title: "Valvoline “Oil Change on Us” Sweepstakes",
    type: "sweepstakes",
    prizes: "400 Winners: $50 Advance Auto Parts or Carquest Gift Card Each (50 Per Weekly Entry Period; Total ARV $20,000); 50 US + DC + PR, 18+ (Free Entry by Email — No Purchase Necessary)",
    frequency: "Enter Weekly",
    ends: "2027-01-05",
    url: "https://www.valvolineglobal.com/en/promotions/advance-auto-parts/weeklywinners/",
    added: "2026-11-24",
  },




  {
    id: 673,
    title: "Dove Men “Holiday Playbook” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $20,000 Check (1 Winner) + (2) Bonus Prizes: $5,000 Check Each (Total ARV $30,000); 50 US + DC, 18+ (Free Mail-in AMOE for Extra Entries; No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2027-01-18",
    url: "https://dovemenholidayplaybook.com",
    hot: true,
    added: "2026-11-25",
  },
  {
    id: 675,
    title: "One Country “Ozark Cabin” Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Custom-Built Ozark Cabin on ~40.5 Acres of Ranch Land on Osage Creek (ARV $2,000,000) OR $1,500,000 Cash Alternative Paid in Monthly Installments; 50 US + DC, 18+ (Void FL, NY, MI, LA, PR; Free Mail-in AMOE, No Purchase Necessary)",
    frequency: "Enter Monthly",
    ends: "2027-12-31",
    url: "https://onecountry.com/pages/your-chance-to-win-this-ultimate-ozark-cabin-or-1-500-000-in-cash",
    hot: true,
    added: "2026-11-25",
  },

  {
    id: 681,
    title: "Tissot “Buzzer Beater” Sweepstakes",
    type: "sweepstakes",
    prizes: "22 Winners: (2) Grand: Trip for 2 to a 2027 NBA Playoffs or WNBA Finals Game — Round-Trip Airfare, 3 Hotel Nights, 2 Game Tickets, $500 Food/Transport Voucher + Tissot Watch (ARV $4,000 Each) + (20) First: Tissot Watch + Signed NBA Memorabilia (ARV up to $600 Each; Total ARV $20,000); 50 US + DC, 18+ (Bonus Entry Within 24 Hours of a Buzzer Beater)",
    frequency: "Enter Once",
    ends: "2027-09-12",
    url: "https://cloud.communication.tissotwatches.com/buzzer-beater",
    hot: true,
    added: "2026-11-26",
  },
  {
    id: 682,
    title: "Supercuts “Holiday Challenge” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $400 Supercuts Gift Card Each — Free Haircuts for a Year (Total ARV $4,000); 50 US + DC + Canada (Excl. QC), 18+ (Free Email AMOE to sweepstakes@regiscorp.com; 3 Salon Visits Also Enter)",
    frequency: "Enter Once",
    ends: "2027-01-31",
    url: "https://www.supercuts.com/holiday",
    added: "2026-11-26",
  },
  {
    id: 690,
    title: "DeFranco Million Sweepstakes",
    type: "sweepstakes",
    prizes: "40 Winners: $25,000 Cash Each (Total ARV $1,000,000; 10 Winners Per Drawing, Non-Winning Entries Roll Over); 50 US + DC, 18+ (1 Online Entry Per Person + Optional Social Bonus Entries)",
    frequency: "Enter Once",
    ends: "2027-02-13",
    url: "https://www.defrancomillion.com",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 693,
    title: "JTV “Greatest Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 9-Day/8-Night Trip for 2 to Paris, France — Round-Trip Airfare, 1 Hotel Night in Paris, 7-Night Viking River Cruise Aboard the Viking Fjorgyn (Apr 25–May 2, 2027) + $825 Spending Money (ARV $17,900); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.jtv.com/sweepstakes",
    hot: true,
    added: "2026-11-27",
  },
  {
    id: 695,
    title: "Sears Home Services “Holiday Home Rescue” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $4,500 Cash Awarded by Check (ARV $4,500); 48 Contiguous US + DC, 18+ (19+ AL/NE, 21+ MS; Free Shop Your Way Account Required; Up to 5 One-Time Bonus Entries for Listing Major Appliances)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.searsprotect.com/holiday-sweepstakes",
    added: "2026-11-27",
  },


  {
    id: 710,
    title: "Gas Monkey Garage \u201cGMG #34 \u2014 2026 Cadillac CT5-V Blackwing\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2026 Cadillac CT5-V Blackwing + Trip for Winner + 2 Guests to Richard Rawlings\u2019 Personal Garage in Dallas (ARV $118,000; $39,333.33 cash alternative); 48 Contiguous US + DC, 18+ (19+ AL/NE, 21+ MS) + Canada (Excl. QC) (Free mail-in AMOE, 256 entries/postcard)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://www.gasmonkeygarage.com",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 711,
    title: "Driving for Good \u201c2026 Jeep Wrangler + WaveRunner + $10,000\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2026 Jeep Wrangler Sport 4x4 + 2026 Yamaha VX Deluxe WaveRunner with Trailer + $10,000 Cash (ARV ~$82,000; full prize requires $250,000 in donations raised, otherwise winner gets 25% of donation proceeds); US, 18+ (Excl. WA) (Free AMOE mailer, 18 entries per mailer; benefits Boys & Girls Clubs of Northeast Texas / Grace Clinic)",
    frequency: "Enter Once",
    ends: "2027-03-23",
    url: "https://www.drivingforgood.org",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 712,
    title: "DRC Media \u201cDRC7 Jeep Gladiator\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2026 Jeep Gladiator + $5,000 Cash/Check (ARV $75,000); USA, 18+ (Valid US Driver\u2019s License Required; Free mail-in AMOE, 50 entries per card)",
    frequency: "Enter Once",
    ends: "2027-05-01",
    url: "https://www.dirtroadcredmedia.com",
    hot: true,
    added: "2026-11-29",
  },
  {
    id: 713,
    title: "Allrecipes \u201cSugar Spice and $25K Nice\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $25,000 Cash (ARV $25,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.allrecipes.com",
    hot: true,
    added: "2026-11-29",
  },


  {
    id: 723,
    title: "Disney Vacation Club \u201cTwice the Magical Tomorrows\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner (+ up to 3 Guests): Aulani Hawaii Vacation Package (ARV $10,965) + Disneyland Vacation Package with 4-Day Park Hopper Tickets (ARV $8,840) (Total ARV $19,805); 50 US + DC, 18+ (1 Entry per Person + up to 15 Bonus Entries for Watching Videos; No DVC Membership Required)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://dvcsweeps.com/DVCFallSweeps",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 724,
    title: "P&G brandSAVER \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner + Guest: 4-Day/3-Night Trip to Super Bowl LXI (Feb 14, 2027, Inglewood, CA) \u2014 Round-Trip Airfare, 3 Hotel Nights, 2 Game Tickets, $400 Spending Money + $4,500 Tax Check (ARV $17,900); 50 US + DC, 18+ (Free brandSAVER Account \u2014 25 Points per Entry \u2014 or Free Email AMOE)",
    frequency: "Enter Once",
    ends: "2027-01-19",
    url: "https://pgbrandsaver.com",
    hot: true,
    added: "2026-11-30",
  },
  {
    id: 725,
    title: "Great Day Improvements \u201c$100,000 Home Makeover\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $100,000 in Home Improvement Products & Services (Windows, Sunrooms, Siding, Doors, Gutters, Roofing, Bathroom Upgrades incl. Labor & Installation; No Cash Alternative; ARV $100,000); US + DC (Excl. CA, FL), 18+ (Must Live in a Sponsor Service Area; 1 Entry per Person)",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://championwindow.com/contest",
    hot: true,
    added: "2026-11-30",
  },

  {
    id: 728,
    title: "The Spruce Eats “Save Your Kitchen” Sweepstakes",
    type: "sweepstakes",
    prizes: "$10,000 Check (ARV $10,000); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.thespruce.com/10kFall26",
    hot: true,
    added: "2026-12-01",
  },

  {
    id: 729,
    title: "Valpak “Kraken” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $1,000 Kraken Account Credit Each (Total ARV $10,000); 50 US + DC (Excl. FL, NY, ME), 18+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://www.valpak.com/kraken",
    added: "2026-12-01",
  },

  {
    id: 730,
    title: "T-Mobile “Get $5K Give $5K” Sweepstakes",
    type: "sweepstakes",
    prizes: "52 Winners: $5,000 Cash to Winner + $5,000 Donation to Winner’s Chosen Local Non-Profit (ARV $10,000 per Prize Package; Total ARV $520,000); 50 US + DC + PR + USVI, 18+",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://www.joyofconnection.com",
    hot: true,
    added: "2026-12-01",
  },


  {
    id: 732,
    title: "Pepsi “Ultimate Tailgate Kit” Sweepstakes at Hooters",
    type: "sweepstakes",
    prizes: "8 Winners: 3 × 55-Inch Smart TV + Pepsi Tailgate Kit (Cooler, Can Coolers, Chair, Cornhole Set; ARV $1,000 Each) + 5 × Tailgate Kit Only (ARV $500 Each; Total ARV $3,500); 50 US + DC, 18+ (19 in AL & NE)",
    frequency: "Enter Daily",
    ends: "2027-01-15",
    url: "https://pepsipromos.com/hooters",
    added: "2026-12-01",
  },






  {
    id: 749,
    title: "Epic Breckenridge Getaway 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 Cash + 5-Night Breckenridge Grand Vacations Resort Stay + 4 Ski Passes (4 Days Each) + $250 Dining Credit (ARV $7,000); 50 US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://bestofbreck.com/epic-breckenridge-getaway-2027/",
    added: "2026-12-02",
  },


  {
    id: 751,
    title: "Zolli Candy “Ultimate Family Getaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "11 Winners: Grand: 5-Day/4-Night All-Inclusive AVA Resort Cancun Stay for 2 Adults + 2 Children (12 & Under) + Up to $2,000 in Flight Gift Cards + 10 Zolli Candy Bundles ($50 Each; Total ARV $4,500); US, 18+",
    frequency: "Enter Once",
    ends: "2027-04-30",
    url: "https://shop.zollipops.com/pages/zolli-candy-x-ava-resort-cancun-sweepstakes",
    added: "2026-12-02",
  },

  {
    id: 752,
    title: "CruiseClub.com “Star of the Seas” Cruise Giveaway",
    type: "sweepstakes",
    prizes: "1 Winner: 7-Night Royal Caribbean Star of the Seas Caribbean Cruise for 2 in a Balcony Cabin from Port Canaveral, incl. Taxes/Port Fees (ARV $4,500; Airfare Not Included); US, 21+",
    frequency: "Enter Once",
    ends: "2027-03-31",
    url: "https://cruiseclub.com/star-of-the-seas-cruise-giveaway/",
    added: "2026-12-02",
  },


  {
    id: 759,
    title: "OREO \u201c2026 Holiday\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "4 Winners: Grand: 6-Night Trip for 2 to Lapland, Finland \u2014 Roundtrip Coach Airfare, Hotel, Airport Transfers, $2,000 Activity Allowance, Gift Bag + $2,710 Spending Money (ARV $16,260) + 3 \u00d7 Year\u2019s Supply of OREO Cookies (ARV $240 Each; Total ARV $16,980); 50 US + DC, 18+ (PR 21+)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.oreo.com/holiday",
    hot: true,
    added: "2026-12-03",
  },

  {
    id: 760,
    title: "Potandon Produce \u201cGiant Hawaiian\u201d Giveaway Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Hawaii \u2014 Roundtrip Economy Airfare + 4 Consecutive Nights Hotel (ARV $7,052); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.sproutstakes.com/",
    added: "2026-12-03",
  },










  {
    id: 780,
    title: "Best Buy \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "54 Winners: Grand (2): 4-Day/3-Night Trip for 2 to Super Bowl LXI, Inglewood, CA Feb 14, 2027 \u2014 Airfare, Hotel, 2 Game + 2 Tailgate Tickets, Ground Transport, $100 Cash + $2,000 Tax Gross-Up (ARV $15,000\u2013$18,000 Each); First (2): TCL 98-Inch QM8L TV + Soundbar w/ Geek Squad Install (ARV $4,899.89 Each); Second (50): $50 My Best Buy Certificate; 50 US + DC + PR, 18+, My Best Buy Member (Free) to Enter Online, Best Buy Winners in Prior 6 Months Ineligible",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.bestbuy.com/site/sweepstakes/super-bowl-lxi/pcmcat1793925199919.c",
    hot: true,
    added: "2026-12-05",
  },

  {
    id: 781,
    title: "Best Buy Gamers \u201cUltimate PlayStation Set Up\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "100 Winners: Grand (1): PS5 Slim 1TB + Wolverine DualSense Controller + 27-Inch PlayStation QHD Monitor + PULSE Elevate Speakers + PULSE Elite Headset (ARV $1,454.95); First (24): PS5 Slim 1TB (ARV $649.99 Each); Second (75): Wolverine DualSense Controller (ARV $84.99 Each); Total ARV $23,428.96; 50 US + DC + PR, 18+, Free My Best Buy Membership for Online Entry (Mail-in for Non-Members), Prior-6-Month Best Buy Winners Ineligible",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.bestbuy.com/site/sweepstakes/playstation-sweepstakes/pcmcat1792422515711.c",
    added: "2026-12-05",
  },




  {
    id: 785,
    title: "Princess Cruises \u201cWeekend Warrior\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand (1): Two Princess Cruises Vouchers Totaling $2,600 Toward 4\u20137 Day Balcony Cruise for 2 (Caribbean, California Coast, or Mexico) + Goodstock by Nolan Ryan Weekend Warrior Steak Pack (ARV $2,750); 50 US + DC + Canada Excl. Quebec, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-04",
    url: "https://sweeps.princesscruisespromo.com/",
    added: "2026-12-05",
  },



  {
    id: 796,
    title: "Valpak Concert Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand (1): 5 Pairs of Tickets (10 Total) to 5 iHeartRadio-Designated Concert Events Nearest Winner's Residence, Subject to Availability (ARV $1,250); 50 US + DC, 18+ or Age of Majority",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://valpak.com/concert",
    added: "2026-12-06",
  },



  {
    id: 800,
    title: "Bulleit & Bites Griddle Sweepstakes",
    type: "sweepstakes",
    prizes: "15 Grand Winners (5 per Entry Period): Traeger Flatrock 3-Zone Griddle + Barbecue Prize Pack — Whiskey Smoker, Whiskey Cube Set, Mixing Glass, Bar Spoon, 2 Bulleit Rocks Glasses, Recipe Card (ARV $1,110.96 Each); 50 US Excl. VA, 21+ (Alcohol Not Part of Prize; Limit 1 Entry per Entry Period, Up to 3 Total)",
    frequency: "Enter Once",
    ends: "2027-06-30",
    url: "https://www.spiritspromos.com/bulleit/traeger-sweepstakes/en/submission/form",
    added: "2026-12-06",
  },

  {
    id: 806,
    title: "Filterbuy “Burnie’s Winner Wonderland” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $27,000 Check/Cash Award (ARV $27,000); USA, 21+ (Free Online Registration; Bonus Entries Available, No Purchase Necessary)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://filterbuy.com/burnies-winner-wonderland/",
    hot: true,
    added: "2026-12-07",
  },





  {
    id: 820,
    title: "Kwik Fill “Celebrate the Season” Giveaway",
    type: "sweepstakes",
    prizes: "24 Winners: 20 Weekday/Weekly Packages ($190–$580 Each) + 4 Grand Packages ($1,100, $1,100, $1,300 + $2,300, Incl. $1,000–$2,000 in Kwik Fill Gift Cards) (Total ARV $12,950); NY, PA + OH Only, 18+ (No Purchase Necessary; Mail-in Entries Received by Dec 23, 2026)",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://www.kwikfill.com/win",
    hot: true,
    added: "2026-12-08",
  },


  {
    id: 822,
    title: "AMC “One Final Game” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Sony Gaming Bundle — 65-Inch BRAVIA 3 II 4K TV, BRAVIA Theater Bar 7 + Sub 7, PlayStation 5 Pro 2TB, Wireless Headset, DualSense Edge Controller, Gaming Chair, Jumanji: The Video Game for PS5 + $250 Gaming Gift Card (ARV $3,737.96); 48 Contiguous US + DC Excl. RI, 18+ (Enter with AMC Stubs Ticket Purchase or Free by Mail, Postmarked by Jan 4, 2027)",
    frequency: "Enter Once",
    ends: "2027-01-03",
    url: "https://www.amctheatres.com/one-final-game-sweepstakes",
    hot: true,
    added: "2026-12-08",
  },



  {
    id: 833,
    title: "Hellmann's “Score Big for Playoffs” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: 5 × $10,000 Check + 5 × Hellmann's/Best Foods Tailgating Merchandise (ARV $100 Each; Total ARV $50,500); 50 US + DC, 18+ (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2027-03-07",
    url: "https://www.scorebigforplayoffs.com/",
    hot: true,
    added: "2026-12-09",
  },


  {
    id: 835,
    title: "Dr. Squatch Ultimate Doomsday Sweepstakes",
    type: "sweepstakes",
    prizes: "36 Winners: Grand: 5-Night NYC Trip for 2, Private Avengers: Doomsday Screening, Marvel Tour, Stunts Masterclass + $500 Dr. Squatch Gift Card (ARV $10,500), 5 × Xbox Series X (ARV $800 Each) + 30 × $100 Walmart Gift Card (Total ARV $17,500); 50 US + DC, 18+ (19+ AL/NE; Max 2 Entries/Person; Free Online Entry)",
    frequency: "Enter Once",
    ends: "2027-02-07",
    url: "https://drsquatch.entertowinprizes.com/",
    hot: true,
    added: "2026-12-09",
  },


  {
    id: 837,
    title: "Visible by Verizon Trip to the WM Phoenix Open Sweepstakes",
    type: "sweepstakes",
    prizes: "2 Winners: Trip for 2 to WM Phoenix Open Feb 10–15, 2027 — Airfare, 5 Hotel Nights, 2 Tournament Tickets, 2 Birds Nest Hospitality Tickets + $1,500 Check Each (ARV $8,000 Each; Total ARV $16,000); US + DC, 18+ (19+ AL/NE; Enter by Texting VISIBLE to 23955 or Email per Official Rules — No Web Form)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://www.visible.com/content/dam/value/visible/apple/visible-by-verizon-trip/Trip-Text-Mail-in-AMOE-Full-FINAL.pdf",
    hot: true,
    added: "2026-12-09",
  },



  {
    id: 841,
    title: "Bud Light Super Bowl LXI “Playoff Payoff” Sweepstakes",
    type: "sweepstakes",
    prizes: "102 Winners: 2 Super Bowl LXI Trip Packages for 2 — Game Tickets, 3 Hotel Nights + $2,000 Prepaid Card Each (ARV $10,000 Each; 1 CA, 1 Non-CA) + 100 × $25 Prepaid Digital Gift Cards (Total ARV $22,500); 50 US + DC, 21+ (5 Entry Periods)",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.budlight.com/SuperBowlLXI",
    hot: true,
    added: "2026-12-10",
  },










  {
    id: 852,
    title: "Credit One Bank “Credit Comeback” Contest",
    type: "sweepstakes",
    prizes: "Up to 34 Winners: $3,400 Cash + $2,266.67 Tax Gross-Up Each (ARV $5,666.67 Each; Total ARV $192,666.78) — Submit ≤100-Word Essay or ≤30-Second Video on Your Credit Comeback Story; 50 US + DC, 18+, Valid US Driver's License/Government Photo ID (Limit 1 Entry/Person)",
    frequency: "Enter Once",
    ends: "2027-01-04",
    url: "https://www.creditonebackscomebacks.com",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 853,
    title: "Beyond Menu “$5,000 Gift Card” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $5,000 in Visa/Amex/Comparable Prepaid Gift Cards (ARV $5,000); US + DC + Puerto Rico, 18+ (Free Online AMOE: 5 Entries/Submission, Max 50 Total; Winner Submits Photo with Promotional Item + W-9)",
    frequency: "Enter Daily",
    ends: "2027-03-31",
    url: "https://swpp.me/a/bmsweepstakes",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 854,
    title: "White Claw “Coachella 2028 Passes” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Up to 2 GA Passes to One 2028 Coachella Weekend (Apr 7–9 or 14–16, 2028) + $3,000 Check (ARV up to $4,600); 50 US + DC, 21+ (Free Shore Club Membership Required)",
    frequency: "Enter Daily",
    ends: "2027-04-30",
    url: "https://www.whiteclaw.com/sweepstakes/wccoachella28",
    hot: true,
    added: "2026-12-11",
  },



  {
    id: 857,
    title: "Kameron Marlowe “Golf Flyaway” Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: Trip for 2 to Orlando, FL (~Feb 25–27, 2027) — Roundtrip Airfare, 2 Nights Hotel, 2 Concert Tickets + Round of Golf with Kameron Marlowe (ARV $3,000); US, 18+ (Check Official Rules for State Exclusions)",
    frequency: "Enter Once",
    ends: "2027-01-11",
    url: "https://forms.sonymusicfans.com/campaign/kameron-marlowe-golf-giveaway/",
    added: "2026-12-11",
  },

  {
    id: 858,
    title: "Coors Light “Football” Sweepstakes",
    type: "sweepstakes",
    prizes: "531 Winners: Grand: VIP ESPN College GameDay Trip for 4 (2027/28 Season) — Airfare, 2 Nights Hotel, $250, Set Tour + 4 Game Tickets (ARV $8,840) + 34 Ticket Prizes, Jackets, Hats, Banners + Caps (Total ARV $32,767); US, 21+ (Check Official Rules for State Exclusions)",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.coorslight.com/en-US/football",
    hot: true,
    added: "2026-12-11",
  },




  {
    id: 862,
    title: "Pepsi “Take Flight” Super Bowl LXI Sweepstakes",
    type: "sweepstakes",
    prizes: "41 Winners: Grand: Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 12–15, 2027) — 2 Game Tickets, Roundtrip Airfare, 3 Nights Hotel, Ground Transport, Gift Bags + $500 Check (ARV up to $11,400) + 30 × $200 NFLShop.com eGift Cards + 10 JetBlue Prize Packs (2 Flight Certificates Each, ARV $500/Pack); 50 US + DC, 18+ (19+ AL/NE; JetBlue TrueBlue Members Get Double Entries)",
    frequency: "Enter Daily",
    ends: "2027-01-10",
    url: "https://takeflightwithpepsi.com/",
    hot: true,
    added: "2026-12-11",
  },

  {
    id: 863,
    title: "Unilever Holiday “Refresh Your Routine” Sweepstakes",
    type: "sweepstakes",
    prizes: "10 Winners: $500 RevTrax Universal Mobile Offer Each for Dove, Degree, Axe, TRESemmé, Nexxus, Vaseline, SheaMoisture + More Unilever Brands (Total ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-31",
    url: "https://www.pdatapartners.com/hf/Unilever/HolidaySweeps/",
    added: "2026-12-11",
  },

  {
    id: 864,
    title: "GoBowling “Free Bowling for a Year” 2027 Sweepstakes",
    type: "sweepstakes",
    prizes: "1 Winner: $1,300 Check ($25/Week for 52 Weeks of Bowling; ARV $1,300); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-03",
    url: "https://gobowling.com/2027freebowlingforayear/",
    added: "2026-12-11",
  },

  {
    id: 867,
    title: "Ritchie Bros. SMS Giveaway \u2014 Win a 2027 Ford F-150",
    type: "sweepstakes",
    prizes: "Grand: 2027 Ford F-150 4-Door XLT SuperCrew (ARV $58,000; Pickup As-Is at Orlando/Davenport, FL Auction Site); US, 18+ Excl. NY (Valid US Mobile; Must Stay SMS-Subscribed Through End)",
    frequency: "Enter Once",
    ends: "2027-02-17",
    url: "https://cloud.e.rbauction.com/sms-contest",
    hot: true,
    added: "2026-12-12",
  },
  {
    id: 871,
    title: "2027 Royal Rumble Flyaway Sweepstakes Presented by Cricket Wireless",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to Royal Rumble in Glendale, AZ (Feb 6, 2027) \u2014 Airfare, 2 Hotel Nights, Ground Transport, 2 Tickets + $500 Prepaid Gift Card (ARV $7,500); 50 US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-01-08",
    url: "https://www.cricketsweepstakes.com/wwe",
    added: "2026-12-12",
  },
  {
    id: 872,
    title: "Dream Vacations / CruiseOne Royal Caribbean Cruise Giveaway",
    type: "sweepstakes",
    prizes: "Grand: Royal Caribbean Cruise Voucher up to $5,000 Toward 1 Balcony Cabin (Book by Jul 12, 2027; Depart by Dec 31, 2027); 50 US + DC, Canada Excl. Quebec + US Territories, 18+",
    frequency: "Enter Once",
    ends: "2027-01-12",
    url: "https://www.DreamVacations.com/Contest",
    added: "2026-12-12",
  },
  {
    id: 873,
    title: "Regal \u201cFly to Family Fun\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: San Francisco Trip for 4 \u2014 Round-Trip Flights, 3-Night 4-Star Hotel with Breakfast, Bike Tour, Attraction Admission + SF Bay Cruise (ARV $4,995); 50 US + DC Excl. RI, 18+ (Free AMOE: Email Name + Phone to RCCSweepstakes@regalcinemas.com, Subject \u201cFly to Family Fun Sweepstakes\u201d)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://rewards.regmovies.com/",
    added: "2026-12-12",
  },
  {
    id: 874,
    title: "Resolute Racing Eclipse Awards Sweepstakes 2026 (NTRA)",
    type: "sweepstakes",
    prizes: "Grand: Trip for 2 to the 56th Eclipse Awards at The Breakers Palm Beach \u2014 2 \u00d7 $500 Travel Vouchers, 2 Nights Hilton West Palm Beach, 2 Tickets + $250 Attire Stipend (ARV $3,800); US + DC, 21+",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://www.ntra.com/eclipse-awards/resolute-racing-eclipse-awards-sweepstakes-2026/",
    added: "2026-12-12",
  },
  {
    id: 876,
    title: "Seaglass \u201cDry January\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "3 Winners: Grand: $2,500 Visa Gift Card + 2 Runners-Up: $250 Visa Gift Card Each (Total ARV $3,000); US, 21+ (Excl. PR/Territories)",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.seaglasswineco.com/dry-january-sweepstakes/",
    added: "2026-12-12",
  },
  {
    id: 877,
    title: "Reckitt Grocery Gift Card Sweepstakes (Lysol / Finish / Mucinex)",
    type: "sweepstakes",
    prizes: "4 Winners: $2,500 Visa Gift Card Each (Total ARV $10,000); 50 US + DC, 18+ (Excl. AK, HI, FL, NY, PR)",
    frequency: "Enter Once",
    ends: "2027-01-20",
    url: "https://reckitt.jebbit.com/5cf0mmdd",
    added: "2026-12-12",
  },

  {
    id: 883,
    title: "Yesway / Allsup\u2019s \u201cRoute 66 Truck\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Ford F-150 Truck (ARV $60,000) + $5,000 Toward Tax/Title/License/Registration (Total ARV $65,000); AZ, MO, NE, NM, OK, SD, TX, WY Only, 18+",
    frequency: "Enter Daily",
    ends: "2027-01-05",
    url: "https://yesway.com/sweepstakes",
    hot: true,
    added: "2026-12-13",
  },

  {
    id: 885,
    title: "Lowe\u2019s \u201cSuper Bowl LXI\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 14, 2027) \u2014 Airfare, 3 Hotel Nights, 2 Game Tickets, Tailgate Passes + $2,000 (ARV up to $21,100) + 200 Winners: $10 Lowe\u2019s eGift Card; US + DC, 18+ (Free MyLowe\u2019s Rewards Membership Required)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.lowes.com/SuperBowLXIsweeps",
    hot: true,
    added: "2026-12-13",
  },

  {
    id: 888,
    title: "Wild About Sprouts \u201cWild About Paradise\u201d Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Hawaii Trip for 2 \u2014 Round-Trip Airfare + 4 Hotel Nights, Travel Mar 1\u2013Oct 31, 2027 (ARV $7,052); US + DC, 18+ Excl. NY, FL, RI",
    frequency: "Enter Once",
    ends: "2027-01-30",
    url: "https://www.wildaboutsweeps.com/",
    hot: true,
    added: "2026-12-13",
  },

  {
    id: 892,
    title: "Dollar Flight Club \u201cSip, Savor & Sun\u201d Canc\u00fan Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 4-Day/3-Night All-Inclusive Stay for 2 at Secrets The Vine Cancun (ARV $1,800) + up to $1,000 Flight Cash; 18+ (See Official Rules)",
    frequency: "Enter Once",
    ends: "2027-01-08",
    url: "https://dollarflightclub.com/giveaways-and-sweepstakes-partnership/sip-savor-and-sun-sweepstakes-december-2026/",
    added: "2026-12-13",
  },
  {
    id: 893,
    title: "Quiksilver \u201cWinter \u201926\u201d Giveaway",
    type: "sweepstakes",
    prizes: "Grand: $1,000 Digital Quiksilver.com Gift Card; US + DC, 18+ Excl. RI (New Email Subscribers Only; Free Email Entry, Optional SMS Bonus Entry)",
    frequency: "Enter Once",
    ends: "2027-01-10",
    url: "https://www.quiksilver.com/pages/winter-26-giveaway",
    added: "2026-12-13",
  },

  {
    id: 897,
    title: "GasTown Sweepstakes — Harley-Davidson / Honda / Yamaha Vehicle Packages",
    type: "sweepstakes",
    prizes: "3 Grand Winners (1 per Entry Period) Choose a Vehicle Package: 2026 Harley-Davidson Road Glide (ARV $30,000), Honda Pioneer 1000-5 Deluxe ($23,199), Yamaha 3-Bike Package ($21,447) or Similar (Total ARV $86,000); 49 US + DC, 18+ Excl. FL, HI, NY",
    frequency: "Enter Daily",
    ends: "2027-02-28",
    url: "https://www.sweeppromo.com/GasTownGiveaway/amoe",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 898,
    title: "Corona “Football” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 3-Day/2-Night Beach Trip for Winner + up to 5 Companions — Airfare, Hotel, $1,000 Spending Money + $5,000 Toward Taxes (ARV $21,250) + 100 First Prizes: Corona Tailgate Gear Bundle ($630 Each); US + DC, 21+",
    frequency: "Enter Daily",
    ends: "2027-02-14",
    url: "https://www.coronausa.com/pages/football-2026",
    hot: true,
    added: "2026-12-14",
  },

  {
    id: 901,
    title: "Disney+ Perks “Super Bowl LXI” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 5-Day/4-Night Super Bowl LXI Trip for 2 to Inglewood, CA (Feb 11–15, 2027) — Airfare, Hotel, 2 Game Tickets + $500 (ARV $11,836); 50 US + DC, 18+ (Free Email AMOE Available, No Subscription Required — See Rules)",
    frequency: "Enter Daily",
    ends: "2027-01-14",
    url: "https://perks.disneyplus.com",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 902,
    title: "Eddie Bauer “Red Rocks and Roam” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 7-Night Club Wyndham Moab, Utah Stay for 4 + $2,000 Airline Credit + $1,000 Prepaid Card (ARV up to $9,000) + 12 Monthly $750 Cards + 52 Weekly $250 Cards (Total ARV $25,945); 50 US + DC + PR, 28+",
    frequency: "Enter Daily",
    ends: "2027-01-12",
    url: "https://ebacamoe.com/",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 904,
    title: "College Football Playoff “VIP Experience” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Las Vegas Trip for 2 (Jan 24–26, 2027) — Airfare, 2 Hotel Nights, 2 Tickets to 2027 CFP Championship Game + Gift Package (ARV $5,000); 50 US + DC, 18+",
    frequency: "Enter Once",
    ends: "2027-01-06",
    url: "https://collegefootballplayoff.com/sports/2026/8/11/vip-sweepstakes",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 905,
    title: "Sony Pictures “Movie Lovers” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Home-Theater Bundle — 75-Inch Sony BRAVIA 4K TV, Dolby Atmos Soundbar, PlayStation 5 Pro, $500 Fandango Gift Card, Blu-ray Player + Headphones (ARV $4,750); 50 US + DC, 18+ (Up to 4 Entries, 1 per Movie Page)",
    frequency: "Enter Once",
    ends: "2027-01-05",
    url: "https://secure.sonypictures.com/sweepstakes/movies/movieloverssweepstakes/thesocialreckoning/",
    added: "2026-12-14",
  },
  {
    id: 906,
    title: "Taco Bell “Nacho Fries for Life” Sweepstakes",
    type: "sweepstakes",
    prizes: "5 Winners: $4,700 Taco Bell Gift Card Each — 1 Order/Week × 52 Weeks × 30 Years (Total ARV $23,500); 50 US + DC, 18+ (Free Taco Bell Rewards Membership; Free Mail-in AMOE Available, No Purchase Necessary)",
    frequency: "Enter Daily",
    ends: "2027-01-06",
    url: "https://www.tacobell.com/promotions/nacho-fries-for-life",
    hot: true,
    added: "2026-12-14",
  },
  {
    id: 908,
    title: "NCAA “Women’s Final Four” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 2027 NCAA Women’s Final Four Trip for 2 to Columbus, OH (Apr 2 & 4, 2027) — 2 All-Session Tickets, 4-Night Hotel Stay + $500 Gift Card (ARV $4,000; Airfare Not Included); US, 18+",
    frequency: "Enter Once",
    ends: "2027-02-01",
    url: "https://cloud.mail2.ncaa.com/championships?pageID=WFF27_ETW_SFMC",
    added: "2026-12-14",
  },

  {
    id: 912,
    title: "JustMenacing “Choose Your Ride #7” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Choice of 1 of 7 Vehicles — incl. 2016 Lamborghini Huracán 610-4 (ARV $195,000), 2019 Lamborghini Urus ($150,000), 1967 Chevrolet Camaro SS ($100,000) — OR $100,000 Cash; 50 US + DC, 18+ (19+ AL/NE, 21+ MS; No Purchase Necessary, Free Mail-in AMOE + 10 Free Entries for Text-Alert Signup)",
    frequency: "Enter Once",
    ends: "2027-01-17",
    url: "https://justmenacing.com/products/ol-bfcm4",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 913,
    title: "RestoMods RM36 “1970 Plymouth Road Runner + $50,000” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: 1970 Plymouth Road Runner (ARV $100,000) + $50,000 Cash (Total ARV $150,000); 50 US + DC, 18+ (19+ AL/NE, Valid Driver’s License; No Purchase Necessary, Free Mail-in AMOE)",
    frequency: "Enter Once",
    ends: "2027-02-05",
    url: "https://restomods.com/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 914,
    title: "SoFi “Down with Debt” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: $100,000 Cash Paid into a SoFi Checking & Savings Account (Winner Must Have/Open Account Within 60 Days of Verification); 50 US + DC, PR + Territories, 18+ (No Purchase/Loan Necessary; Free Mail-in AMOE Available)",
    frequency: "Enter Once",
    ends: "2027-01-18",
    url: "https://www.sofi.com/down-with-debt-sweepstakes/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 915,
    title: "SoFi “From Student Debt, To All Set” Sweepstakes",
    type: "sweepstakes",
    prizes: "Grand: Payment of up to $100,000 Toward Your Primary Student Loan Balance, Paid Directly to Lender/Servicer (Capped at Balance); 50 US + DC + PR, 18+ (19+ AL/NE; Must Have an Existing Student Loan; No Purchase/Loan Necessary, Free Mail-in AMOE Available)",
    frequency: "Enter Once",
    ends: "2027-01-15",
    url: "https://www.sofi.com/StudentDebttoAllSet-Sweepstakes/",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 916,
    title: "Robby Layton RLN9 “2027 Ram Power Wagon + Forest River” Giveaway",
    type: "sweepstakes",
    prizes: "Grand: 2027 Ram Power Wagon 2500 + 2021 Forest River Impression Travel Trailer (Total ARV $100,000; Cash Alternative = 1/3 of ARV); US, 18+ Excl. RI (No Purchase Necessary, Free Daily Online AMOE)",
    frequency: "Enter Daily",
    ends: "2027-01-13",
    url: "https://robbylayton.com/pages/amoe",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 917,
    title: "Corvette Grand Sport Dream Giveaway — 2017 Corvette Grand Sport Collector Edition",
    type: "sweepstakes",
    prizes: "Grand: 2017 Chevrolet Corvette Grand Sport Collector Edition + $24,000 Toward Federal Tax Withholding, OR $60,000 Cash Alternative (Total ARV $97,750); US + Canada Excl. Quebec, 18+ (No Donation Necessary, Free Mail-in Entry-Code Request)",
    frequency: "Enter Once",
    ends: "2027-01-14",
    url: "https://www.dreamgiveaway.com/dg/draw/220?promo=PL0926C2",
    hot: true,
    added: "2026-12-15",
  },
  {
    id: 920,
    title: "Kentucky Dream Giveaway #004 — 2019 Ford Raptor + Two Honda Dirt Bikes",
    type: "sweepstakes",
    prizes: "Grand: 2019 Ford F-150 Raptor + 2016 Honda CRF250R + 2022 Honda CRF450R (Combined ARV $50,000); US + DC, 18+ Excl. NY, FL, RI (No Purchase Necessary, Free Mail-in AMOE After Portal Registration)",
    frequency: "Enter Once",
    ends: "2027-01-09",
    url: "https://kentuckydream.com/pages/official-rules-for-giveaway-4",
    added: "2026-12-15",
  },

];


function daysLeft(dateStr: string) {
  const end = new Date(dateStr + "T23:59:59");
  const diff = end.getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function isNew(added: string) {
  const diff = Date.now() - new Date(added + "T00:00:00").getTime();
  return diff < 3 * 24 * 60 * 60 * 1000;
}

function formatDate(dateStr: string) {
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}

const FILTERS = ["All", "Instant Win Games", "Sweepstakes"] as const;

export default function Home() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [search, setSearch] = useState("");

  const allSweeps = SWEEPSTAKES.filter((s) => daysLeft(s.ends) >= 0);

  const filtered = allSweeps.filter((s) => {
    const matchFilter =
      filter === "All" ||
      (filter === "Instant Win Games" && s.type === "instant") ||
      (filter === "Sweepstakes" && s.type === "sweepstakes");
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const instantWins = filtered
    .filter((s) => s.type === "instant")
    .sort((a, b) => a.ends.localeCompare(b.ends));
  const sweeps = filtered
    .filter((s) => s.type === "sweepstakes")
    .sort((a, b) => a.ends.localeCompare(b.ends));

  const inputStyle: React.CSSProperties = {
    padding: "10px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    background: "#fff",
    color: "#0f172a",
    fontSize: "0.95rem",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  function renderListing(s: Listing) {
    const left = daysLeft(s.ends);
    return (
      <li
        key={s.id}
        id={`sweep-${s.id}`}
        style={{
          listStyle: "none",
          padding: "16px 0",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: "1 1 300px", minWidth: 0 }}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "#1d4ed8",
              textDecoration: "none",
            }}
          >
            {s.title}
          </a>{" "}
          <a
            href={`#sweep-${s.id}`}
            title="Link directly to this sweepstakes"
            style={{
              fontSize: "0.8rem",
              color: "#94a3b8",
              textDecoration: "none",
              marginLeft: "4px",
            }}
          >
            &#128279;
          </a>{" "}
          {s.hot && (
            <span
              style={{
                background: "#dc2626",
                color: "#fff",
                fontSize: "0.7rem",
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: "4px",
                marginLeft: "6px",
                whiteSpace: "nowrap",
              }}
            >
              HOT!
            </span>
          )}
          {isNew(s.added) && (
            <span
              style={{
                background: "#16a34a",
                color: "#fff",
                fontSize: "0.7rem",
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: "4px",
                marginLeft: "6px",
                whiteSpace: "nowrap",
              }}
            >
              NEW
            </span>
          )}
          <div style={{ color: "#475569", fontSize: "0.9rem", marginTop: "6px" }}>
            Prizes: {s.prizes} | {s.frequency} | Ends {formatDate(s.ends)} (
            {left === 0 ? "ends today" : `${left} day${left === 1 ? "" : "s"} left`})
          </div>
        </div>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            background: "#1d4ed8",
            color: "#fff",
            fontWeight: 700,
            fontSize: "0.9rem",
            padding: "10px 22px",
            borderRadius: "8px",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          Enter Now
        </a>
      </li>
    );
  }

  function renderSection(title: string, items: Listing[]) {
    if (items.length === 0) return null;
    return (
      <section style={{ marginTop: "32px" }}>
        <h2
          style={{
            fontSize: "1.4rem",
            fontWeight: 800,
            color: "#0f172a",
            borderBottom: "3px solid #1d4ed8",
            paddingBottom: "8px",
            marginBottom: "8px",
          }}
        >
          {title}
        </h2>
        <p style={{ color: "#64748b", fontSize: "0.85rem", margin: "0 0 8px" }}>
          Filter: Showing <strong>{items.length}</strong> active
        </p>
        <ul style={{ margin: 0, padding: 0 }}>{items.map(renderListing)}</ul>
      </section>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        color: "#0f172a",
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      {/* HEADER */}
      <header
        style={{
          background: "#0f172a",
          color: "#fff",
          padding: "18px 24px",
        }}
      >
        <div style={{ fontSize: "1.5rem", fontWeight: 900 }}>
          Sweepstakes <span style={{ color: "#60a5fa" }}>Central</span>
        </div>
        <div style={{ fontSize: "0.78rem", color: "#94a3b8" }}>
          Updated Daily &middot; Free to Enter &middot; No Purchase Necessary
        </div>
      </header>

      {/* INTRO */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 24px 48px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: 900, margin: "0 0 12px" }}>
          Sweepstakes &amp; Instant Win Games
        </h1>
        <p style={{ color: "#475569", lineHeight: 1.7, margin: "0 0 12px" }}>
          Sweepstakes Central tracks active sweepstakes and instant win games, updated
          daily. Enter to win cash prizes, gift cards, vacations, electronics, and more
          — all free to enter with no purchase necessary. From daily entry sweepstakes
          to one-time instant win games where you find out immediately if you&apos;ve won,
          every listing links straight to the official sponsor entry page.
        </p>
        <p style={{ color: "#475569", margin: "0 0 20px", fontSize: "0.95rem" }}>
          Bookmark this page and check back daily — new sweepstakes are added regularly!{" "}
          <span
            style={{
              background: "#16a34a",
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 800,
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            NEW
          </span>{" "}
          = Added in the last 3 days{" "}
          <span
            style={{
              background: "#dc2626",
              color: "#fff",
              fontSize: "0.7rem",
              fontWeight: 800,
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            HOT!
          </span>{" "}
          = Must-Enter!
        </p>
        <p style={{ fontSize: "1.1rem", fontWeight: 700, margin: "0 0 20px" }}>
          Currently <span style={{ color: "#1d4ed8" }}>{allSweeps.length}</span> active
          giveaways!
        </p>

        {/* TOP GUIDES STRIP */}
        <nav
          aria-label="Start with these guides"
          style={{
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: "10px",
            padding: "14px 16px",
            margin: "0 0 20px",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: "0.95rem", marginBottom: "8px" }}>
            New here? Start with these guides
          </div>
          <div style={{ display: "flex", gap: "8px 18px", flexWrap: "wrap", fontSize: "0.92rem" }}>
            <a href="/blog/how-to-win-sweepstakes-tips" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              How to Actually Win Sweepstakes
            </a>
            <a href="/blog/sweepstakes-scams-red-flags" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              Sweepstakes Scams: 7 Red Flags
            </a>
            <a href="/blog/i-won-20-jameson-instant-win-claim" style={{ color: "#1d4ed8", fontWeight: 700, textDecoration: "none" }}>
              I Won $20 on My Own Site
            </a>
            <a href="/blog" style={{ color: "#475569", fontWeight: 700, textDecoration: "none" }}>
              All guides &rarr;
            </a>
          </div>
        </nav>

        {/* SEARCH + FILTER */}
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "8px" }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sweepstakes..."
            style={{ ...inputStyle, maxWidth: "340px" }}
          />
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "8px 18px",
                borderRadius: "100px",
                border: `1px solid ${filter === f ? "#1d4ed8" : "#cbd5e1"}`,
                background: filter === f ? "#1d4ed8" : "#fff",
                color: filter === f ? "#fff" : "#475569",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "0.85rem",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p style={{ color: "#64748b", marginTop: "32px" }}>
            No sweepstakes found. Try a different search or filter.
          </p>
        )}

        {renderSection("Instant Win Games", instantWins)}
        {renderSection("Sweepstakes", sweeps)}

        {/* TIPS & GUIDES */}
        <section style={{ marginTop: "40px" }}>
          <h2
            style={{
              fontSize: "1.4rem",
              fontWeight: 800,
              color: "#0f172a",
              borderBottom: "3px solid #1d4ed8",
              paddingBottom: "8px",
              marginBottom: "8px",
            }}
          >
            Sweepstakes Tips &amp; Guides
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.9rem", margin: "0 0 12px" }}>
            New to sweepstakes? Learn how to enter smarter, avoid scams, and
            understand what happens when you win.
          </p>
          <ul style={{ margin: 0, padding: 0 }}>
            {POSTS.map((p) => (
              <li key={p.slug} style={{ listStyle: "none", marginBottom: "10px" }}>
                <a
                  href={`/blog/${p.slug}`}
                  style={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#1d4ed8",
                    textDecoration: "none",
                  }}
                >
                  {p.title}
                </a>
                <div style={{ color: "#94a3b8", fontSize: "0.8rem" }}>{p.date}</div>
              </li>
            ))}
          </ul>
        </section>

        <p style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: "40px", lineHeight: 1.6 }}>
          Listings last verified January 1, 2027. Always check the official rules on
          the sponsor&apos;s page before entering. Sweepstakes Central is not affiliated
          with the sponsors listed.
        </p>
      </main>

      <Comments />

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "28px 24px",
          borderTop: "1px solid #e2e8f0",
          color: "#94a3b8",
          fontSize: "0.8rem",
          background: "#fff",
        }}
      >
        <p style={{ margin: "0 0 8px" }}>
          &copy; 2026 Sweepstakes Central &middot; Updated Daily &middot; Free to Enter
        </p>
        <p style={{ margin: 0 }}>
          <a href="/blog" style={{ color: "#64748b", marginRight: "16px" }}>
            Tips & Guides
          </a>
          <a href="/about" style={{ color: "#64748b", marginRight: "16px" }}>
            About
          </a>
          <a href="/privacy" style={{ color: "#64748b", marginRight: "16px" }}>
            Privacy Policy
          </a>
          <a href="/terms" style={{ color: "#64748b", marginRight: "16px" }}>
            Terms
          </a>
          <a href="/affiliate-disclosure" style={{ color: "#64748b", marginRight: "16px" }}>
            Affiliate Disclosure
          </a>
          <a href="/contact" style={{ color: "#64748b" }}>
            Contact
          </a>
        </p>
      </footer>
    </div>
  );
}
