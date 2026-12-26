// Platform fee definitions, SEO metadata, fee tables, and FAQs for FeePilot
// Pure static data — easy to add new platforms or update fee schedules each year.

const SITE = {
  name: 'FeePilot',
  domain: 'https://sellerfeepilot.com',
  year: '2026',
  tagline: 'Free E-Commerce Seller Fee & Profit Calculators',
  description:
    'Calculate exact seller fees, net profit, profit margin, and break-even prices for TikTok Shop, Etsy, eBay, Depop, Whatnot, and PayPal. Updated for 2026 — 100% free & instant.',
};

// Replace these URLs with your personal affiliate referral links once approved!
const AFFILIATES = {
  shopify: {
    badge: 'Save on Fees',
    title: 'Keep more profit with your own store on Shopify',
    desc: 'Tired of 10%–20% marketplace commissions? Launch your own storefront with 2.9% + $0.30 payments and full customer ownership.',
    cta: 'Try Shopify ($1/mo) →',
    url: 'https://www.shopify.com/',
    accent: '#5e8e3e',
  },
  printify: {
    badge: 'Zero Inventory',
    title: 'Scale Etsy & TikTok Shop with Printify Print-on-Demand',
    desc: 'Create custom products with $0 upfront inventory—Printify prints and ships directly to your buyers automatically.',
    cta: 'Start Free on Printify →',
    url: 'https://printify.com/',
    accent: '#16a34a',
  },
  shippo: {
    badge: 'Cut Shipping Costs',
    title: 'Save up to 90% on USPS & UPS shipping labels',
    desc: 'Compare discounted carrier rates in seconds and protect your profit margin on every eBay, Poshmark, Mercari, or Depop order.',
    cta: 'Compare Rates on Shippo →',
    url: 'https://goshippo.com/',
    accent: '#7b4bff',
  },
};

const PLATFORMS = [
  {
    slug: 'tiktok-shop-fee-calculator',
    id: 'tiktok',
    shortName: 'TikTok Shop',
    badge: 'Hot in 2026',
    color: '#fe2c55',
    title: 'TikTok Shop Fee Calculator (2026) — Fees & Net Profit',
    metaDescription:
      'Free 2026 TikTok Shop fee calculator with no signup required. Estimate category referral fees, affiliate commissions, shipping, and expected net profit.',
    h1: 'TikTok Shop Fee & Profit Calculator',
    heroLead:
      'Estimate your TikTok Shop US referral fee, affiliate commission, and expected net profit per order—free, no signup required.',
    howToSteps: [
      { title: 'Pick category & affiliate rate', desc: 'Select your TikTok Shop category tier and creator commission %.' },
      { title: 'Enter price & costs', desc: 'Add selling price, product cost (COGS), and your shipping cost.' },
      { title: 'Check net profit & target price', desc: 'See estimated referral fees, margin, or solve your break-even listing price.' },
    ],
    subtitle:
      'Estimate your exact TikTok Shop US referral fee, affiliate creator commission, shipping cost, and net profit margin in seconds.',
    defaults: {
      salePrice: 34.99,
      shippingCharged: 0,
      itemCost: 11.5,
      shippingCost: 4.95,
      extraPercent: 10,
      extraLabel: 'Affiliate Commission (%)',
      extraHelp: 'Creator affiliate rate (typically 10%–20%, set 0 if selling organically)',
      category: 'standard',
    },
    categories: [
      { id: 'standard', label: 'Standard Categories (6% Referral Fee)', rate: 0.06 },
      { id: 'jewelry', label: 'Fine Jewelry / Pre-Owned (5% Referral Fee)', rate: 0.05 },
      { id: 'electronics', label: 'Electronics / Accessories (6% Referral Fee)', rate: 0.06 },
    ],
    feeRows: [
      ['Referral Fee (US Categories)', '6% standard (5% on eligible fine jewelry & pre-owned)'],
      ['Affiliate Creator Commission', 'Optional: typically 10% – 20% (you set the rate)'],
      ['Payment Processing', 'Included in the referral fee'],
      ['Listing Fee', '$0.00 (Free to list)'],
    ],
    faqs: [
      {
        q: 'How much does TikTok Shop charge sellers in 2026?',
        a: 'TikTok Shop US charges 6% on most categories and 5% on eligible fine jewelry and pre-owned items, calculated on item price plus buyer-paid shipping minus seller discounts. Payment processing is included.',
      },
      {
        q: 'How do TikTok Shop affiliate commissions work?',
        a: 'When a creator drives a completed order through an affiliate link or video, you pay the affiliate rate you set (often 10% to 20%) in addition to the referral fee.',
      },
      {
        q: 'Are affiliate commissions included in TikTok Shop platform fees?',
        a: 'No. We separate affiliate commissions from platform referral fees so you can see both TikTok Shop’s base take-rate and your marketing spend clearly.',
      },
      {
        q: 'How can I price a product for a target net profit on TikTok Shop?',
        a: 'Enter your desired net profit in the Reverse Target Profit Solver inside the calculator to calculate the listing price needed after referral fees, affiliate commission, and shipping.',
      },
    ],
  },
  {
    slug: 'etsy-fee-calculator',
    id: 'etsy',
    shortName: 'Etsy',
    badge: 'Most Popular',
    color: '#f1641e',
    title: 'Etsy Fee Calculator (2026) — Listing, Transaction & Profit',
    metaDescription:
      'Calculate exact 2026 Etsy seller fees including $0.20 listing fee, 6.5% transaction fee, 3% + $0.25 payment processing, and optional Offsite Ads.',
    h1: 'Etsy Fee & Profit Calculator',
    subtitle:
      'Break down Etsy’s $0.20 listing fee, 6.5% transaction fee, 3% + $0.25 payment processing, and optional Offsite Ads so you never underprice handmade or digital goods.',
    defaults: {
      salePrice: 28.0,
      shippingCharged: 5.0,
      itemCost: 7.5,
      shippingCost: 4.6,
      extraPercent: 0,
      extraLabel: 'Offsite Ads Fee (%)',
      extraHelp: '0% if organic, 15% standard Offsite Ads, or 12% if shop revenue > $10k/yr',
      category: 'us',
    },
    categories: [
      { id: 'us', label: 'United States (3% + $0.25 Processing)', rate: 0.03, fixed: 0.25, currency: '$', currencyCode: 'USD', regionLabel: 'US (USD)' },
      { id: 'uk', label: 'United Kingdom (4% + £0.20 Processing)', rate: 0.04, fixed: 0.2, currency: '£', currencyCode: 'GBP', regionLabel: 'UK (GBP)' },
      { id: 'ca', label: 'Canada (3% + C$0.25 Processing)', rate: 0.03, fixed: 0.25, currency: 'C$', currencyCode: 'CAD', regionLabel: 'Canada (CAD)' },
      { id: 'eu', label: 'European Union (4% + €0.30 Processing)', rate: 0.04, fixed: 0.3, currency: '€', currencyCode: 'EUR', regionLabel: 'EU (EUR)' },
    ],
    feeRows: [
      ['Listing Fee', '$0.20 per item listed (renews every 4 months or when sold)'],
      ['Transaction Fee', '6.5% of total order (Item Price + Shipping Charged)'],
      ['Etsy Payments Processing (US)', '3.0% + $0.25 of total order'],
      ['Offsite Ads (Optional)', '15% (under $10k/yr) or 12% (mandatory above $10k/yr)'],
    ],
    faqs: [
      {
        q: 'What percentage does Etsy take from a sale in 2026?',
        a: 'For US sellers without Offsite Ads, Etsy takes $0.20 to list plus 6.5% transaction fee and 3% + $0.25 payment processing—roughly 9.5% + $0.45 per order.',
      },
      {
        q: 'Does Etsy charge fees on shipping?',
        a: 'Yes. Both the 6.5% transaction fee and the 3% payment processing fee apply to the item price AND any shipping amount you charge the buyer.',
      },
      {
        q: 'When are Etsy Offsite Ads mandatory?',
        a: 'If your Etsy shop earns more than $10,000 USD in a 12-month period, Offsite Ads become mandatory at a discounted 12% fee on orders attributed to those ads.',
      },
    ],
  },
  {
    slug: 'ebay-fee-calculator',
    id: 'ebay',
    shortName: 'eBay',
    badge: 'High Volume',
    color: '#0064d2',
    title: 'eBay Fee Calculator (2026) — Final Value Fee & Profit',
    metaDescription:
      'Free 2026 eBay seller fee calculator. Estimate final value fees by category, $0.40 per-order fee, promoted listing ads, shipping, and net profit.',
    h1: 'eBay Seller Fee & Profit Calculator',
    subtitle:
      'Instantly calculate eBay Final Value Fees, per-order fixed fees, promoted listing ad rates, and real take-home profit before you list.',
    defaults: {
      salePrice: 49.99,
      shippingCharged: 6.99,
      itemCost: 18.0,
      shippingCost: 6.5,
      extraPercent: 2,
      extraLabel: 'Promoted Listing Ad Rate (%)',
      extraHelp: 'Optional eBay Promoted Listing percentage (enter 0 if not promoted)',
      category: 'most',
    },
    categories: [
      { id: 'most', label: 'Most Categories (13.6% + $0.40)', rate: 0.136, fixed: 0.4 },
      { id: 'books', label: 'Books, Movies & Music (15.3% + $0.40)', rate: 0.153, fixed: 0.4 },
      { id: 'sneakers', label: 'Athletic Shoes $150+ (8% + $0.40)', rate: 0.08, fixed: 0.4 },
      { id: 'guitar', label: 'Guitars & Basses (6.7% + $0.40)', rate: 0.067, fixed: 0.4 },
      { id: 'store', label: 'eBay Store Subscriber Avg (12.35% + $0.40)', rate: 0.1235, fixed: 0.4 },
    ],
    feeRows: [
      ['Final Value Fee (Most Categories)', '13.6% of total sale (Item + Shipping)'],
      ['Per-Order Fixed Fee', '$0.40 (for orders over $10; $0.30 if $10 or less)'],
      ['Promoted Listings', 'Optional: 2% – 15% of total sale'],
      ['Insertion Fee', '$0.00 (up to 250 free monthly listings)'],
    ],
    faqs: [
      {
        q: 'How much is eBay’s Final Value Fee in 2026?',
        a: 'For most categories without an eBay Store subscription, eBay charges 13.6% of the total transaction amount (including shipping) plus $0.40 per order (or $0.30 for orders $10 and under).',
      },
      {
        q: 'Does eBay charge fees on sales tax?',
        a: 'Yes, eBay calculates Final Value Fees on the total amount of the sale including buyer-paid shipping and sales tax. You can factor estimated tax into the shipping/total field for a conservative margin.',
      },
      {
        q: 'How much does an eBay Store save on fees?',
        a: 'Basic and higher eBay Store subscriptions reduce Final Value Fees in many categories by roughly 0.9% to 1.25%, which pays for itself once you sell consistently every month.',
      },
    ],
  },
  {
    slug: 'depop-fee-calculator',
    id: 'depop',
    shortName: 'Depop',
    badge: '0% Selling Fee',
    color: '#ff2300',
    title: 'Depop Fee Calculator (2026) — US & UK Fees & Profit',
    metaDescription:
      'Free 2026 Depop fee calculator for US ($) and UK (£) sellers. Estimate Depop Payments, optional 12% Boosted Listings, shipping, and expected net profit.',
    h1: 'Depop Fee & Profit Calculator',
    heroLead:
      'Calculate Depop fees and expected net profit across US ($ USD) and UK (£ GBP)—select your selling region below to switch rates and currency automatically.',
    showRegionBanner: true,
    howToSteps: [
      { title: 'Select region & Boost rate', desc: 'Pick US ($), UK (£), or Other Regions, and enter 12% if sold via Boosted Listings.' },
      { title: 'Enter price, shipping & cost', desc: 'Add item sale price, buyer-paid shipping, and your item and postage costs.' },
      { title: 'Review fees & payout', desc: 'See estimated Depop Payments processing fees, profit margin, or target listing price.' },
    ],
    subtitle:
      'Depop removed its 10% selling fee in the US & UK—calculate your exact Depop Payments processing fee, optional 12% Boost fee, and take-home profit.',
    defaults: {
      salePrice: 32.0,
      shippingCharged: 5.99,
      itemCost: 8.0,
      shippingCost: 5.99,
      extraPercent: 0,
      extraLabel: 'Boosted Listing Fee (%)',
      extraHelp: 'Enter 12 if sold via Depop Boosted Listings in the US/UK (8% in AU), otherwise 0',
      category: 'us',
    },
    categories: [
      { id: 'us', label: 'United States (0% Selling + 3.3% + $0.45)', rate: 0.033, fixed: 0.45, currency: '$', currencyCode: 'USD', regionLabel: 'US (USD)' },
      { id: 'uk', label: 'United Kingdom (0% Selling + 2.9% + £0.30)', rate: 0.029, fixed: 0.3, currency: '£', currencyCode: 'GBP', regionLabel: 'UK (GBP)' },
      { id: 'other', label: 'Other Regions (10% Selling + 3.3% + $0.45)', rate: 0.133, fixed: 0.45, currency: '$', currencyCode: 'USD', regionLabel: 'International (USD)' },
    ],
    feeRows: [
      ['Depop Selling Fee (US & UK)', '0% (Removed for US, UK & AU sellers)'],
      ['Depop Payments (US / UK)', '3.3% + $0.45 (US) · 2.9% + £0.30 (UK)'],
      ['Other Regions Selling Fee', '10% selling fee + regional payment processing'],
      ['Boosted Listings (Optional)', '12% of total sale in US & UK (8% in AU) when attributed'],
      ['Listing Fee', '$0.00 / £0.00 (Free to list)'],
    ],
    faqs: [
      {
        q: 'Does Depop charge selling fees in the US or UK in 2026?',
        a: 'No—Depop eliminated its 10% selling fee for US and UK sellers. Sellers pay only Depop Payments processing (3.3% + $0.45 in the US, or 2.9% + £0.30 in the UK) unless an item sells via Boosted Listings.',
      },
      {
        q: 'What is the Depop UK payment processing fee?',
        a: 'For UK sellers, Depop charges 0% selling fee plus 2.9% + £0.30 Depop Payments processing on the total transaction amount (item price plus buyer-paid shipping). Switch the selector above to United Kingdom to calculate directly in GBP (£).',
      },
      {
        q: 'How does the Depop Boosted Listings fee work?',
        a: 'You only pay the Boosted Listings fee (12% in the US and UK, 8% in Australia) if a buyer purchases within 28 days of viewing your boosted tile. Enter 12 in the Boosted Listing field above to test your margin.',
      },
      {
        q: 'When does Depop still charge a 10% selling fee?',
        a: 'Sellers outside the US, UK, and Australia still pay Depop’s 10% selling fee on item price and shipping in addition to payment processing.',
      },
    ],
  },
  {
    slug: 'whatnot-fee-calculator',
    id: 'whatnot',
    shortName: 'Whatnot',
    badge: 'Live Selling',
    color: '#eab308',
    title: 'Whatnot Seller Fee Calculator (2026) — Commission & Profit',
    metaDescription:
      'Free 2026 Whatnot fee calculator for live stream sellers. Calculate the 8% commission, 2.9% + $0.30 payment processing fee, shipping, and net profit.',
    h1: 'Whatnot Seller Fee & Profit Calculator',
    subtitle:
      'Plan your live auction starting bids with confidence—calculate Whatnot’s 8% commission, 2.9% + $0.30 processing fee, and true net profit per item.',
    defaults: {
      salePrice: 45.0,
      shippingCharged: 4.5,
      itemCost: 20.0,
      shippingCost: 4.5,
      extraPercent: 0,
      extraLabel: 'Giveaway / Promo Cost (%)',
      extraHelp: 'Optional % buffer for giveaways or show promotion',
      category: 'standard',
    },
    categories: [
      { id: 'standard', label: 'Standard Categories (8% + 2.9% + $0.30)', rate: 0.08, procRate: 0.029, fixed: 0.3 },
      { id: 'coins', label: 'Coins & Money / Electronics (4% + 2.9% + $0.30)', rate: 0.04, procRate: 0.029, fixed: 0.3 },
    ],
    feeRows: [
      ['Whatnot Commission (Standard)', '8% of item sale price'],
      ['Reduced Commission (Coins / Electronics)', '4% of item sale price'],
      ['Payment Processing Fee', '2.9% + $0.30 of total (Item + Buyer Shipping)'],
      ['Listing Fee', '$0.00'],
    ],
    faqs: [
      {
        q: 'How much does Whatnot take from sellers in 2026?',
        a: 'Whatnot charges an 8% commission on the item price for most categories (4% for Coins & Money and select Electronics), plus a 2.9% + $0.30 payment processing fee calculated on the full order total including buyer-paid shipping.',
      },
      {
        q: 'Why is the processing fee slightly higher than 2.9% of the item price?',
        a: 'Payment processing (2.9% + $0.30) applies to the total amount charged to the buyer’s card, which includes shipping and applicable sales tax.',
      },
    ],
  },
  {
    slug: 'paypal-fee-calculator',
    id: 'paypal',
    shortName: 'PayPal',
    badge: 'Freelance & Biz',
    color: '#003087',
    title: 'PayPal Fee Calculator (2026) — Fee & Invoice Amount',
    metaDescription:
      'Free 2026 PayPal fee calculator with no signup required. Estimate PayPal fees by payment type and see how much to invoice to net your target amount.',
    h1: 'PayPal Fee & Invoice Calculator',
    heroLead:
      'See estimated PayPal fees by payment type—and calculate how much to request so you receive your exact target net payout.',
    howToSteps: [
      { title: 'Choose payment type & FX', desc: 'Select Standard Card, PayPal Checkout/Invoicing, QR, or Charity plus any 1.5% international fee.' },
      { title: 'Enter amount or target payout', desc: 'Type the gross payment amount—or put your desired payout in Reverse Target Profit.' },
      { title: 'See fees & invoice total', desc: 'Check estimated PayPal deductions, net payout, or the exact amount to invoice your client.' },
    ],
    subtitle:
      'Calculate exact PayPal Goods & Services, Checkout, and International fees—plus instantly see how much to request so you receive your exact target amount.',
    defaults: {
      salePrice: 100.0,
      shippingCharged: 0,
      itemCost: 0,
      shippingCost: 0,
      extraPercent: 0,
      extraLabel: 'International / Currency Fee (%)',
      extraHelp: 'Add 1.5% for international commercial payments, or 0% for domestic US',
      category: 'standard',
    },
    categories: [
      { id: 'standard', label: 'US Standard Card / Commercial (2.99% + $0.49)', rate: 0.0299, fixed: 0.49 },
      { id: 'checkout', label: 'PayPal Checkout / Invoicing / Venmo (3.49% + $0.49)', rate: 0.0349, fixed: 0.49 },
      { id: 'qr', label: 'QR Code Transactions > $10 (1.90% + $0.10)', rate: 0.019, fixed: 0.1 },
      { id: 'charity', label: 'Confirmed Charity (1.99% + $0.49)', rate: 0.0199, fixed: 0.49 },
    ],
    feeRows: [
      ['Standard Card / Commercial Processing', '2.99% + $0.49 (US Domestic)'],
      ['PayPal Checkout / Invoicing / Venmo', '3.49% + $0.49 (US Domestic)'],
      ['International Commercial Surcharge', '+1.50% cross-border fee (+FX spread if converting)'],
      ['Friends & Family (Balance / Bank)', '$0.00 (No buyer/seller protection)'],
    ],
    faqs: [
      {
        q: 'How much does PayPal take from $100 in 2026?',
        a: 'Under Standard Card / Commercial processing (2.99% + $0.49), PayPal takes $3.48 from a $100 payment, leaving $96.52. Under PayPal Checkout or Invoicing (3.49% + $0.49), PayPal takes $3.98, leaving $96.02.',
      },
      {
        q: 'How much should I ask for to receive $100 after PayPal fees?',
        a: 'Enter 100 in the Reverse Target Profit Solver above: at 2.99% + $0.49, request $103.59 to net $100.00; for PayPal Checkout / Invoicing (3.49% + $0.49), request $104.12.',
      },
      {
        q: 'Does PayPal charge more for international payments?',
        a: 'Yes. US commercial cross-border transactions typically carry an additional 1.50% international surcharge on top of the domestic rate (plus a currency conversion spread if PayPal converts currencies).',
      },
    ],
  },
  {
    slug: 'poshmark-fee-calculator',
    id: 'poshmark',
    shortName: 'Poshmark',
    badge: 'Flat 20%',
    color: '#7f0353',
    title: 'Poshmark Fee Calculator (2026) — Fees & Net Profit',
    metaDescription:
      'Free 2026 Poshmark fee calculator with no signup required. Estimate selling fees ($2.95 under $15 or 20% above), shipping discounts, and expected net profit.',
    h1: 'Poshmark Fee & Profit Calculator',
    heroLead:
      'See Poshmark selling fees, shipping discounts, and your expected net profit in seconds—supports US ($) and Canada (C$) tiers.',
    howToSteps: [
      { title: 'Choose US ($) or Canada (C$)', desc: 'Select your Poshmark marketplace tier and optional offer buffer.' },
      { title: 'Enter listing price & shipping', desc: 'Add listing price, item cost (COGS), and any shipping discount you cover.' },
      { title: 'Check net payout & pricing', desc: 'Review Poshmark’s $2.95 flat fee or 20% commission and expected net take-home profit.' },
    ],
    subtitle:
      'Instantly calculate Poshmark’s $2.95 flat fee for sales under $15, 20% commission on $15+ orders, closet clear-out shipping discounts, and real profit.',
    defaults: {
      salePrice: 42.0,
      shippingCharged: 0,
      itemCost: 12.0,
      shippingCost: 0,
      extraPercent: 0,
      extraLabel: 'Promoted Closet / Offer Buffer (%)',
      extraHelp: 'Optional % buffer for Promoted Closet ads or bundle discounts',
      category: 'us',
    },
    categories: [
      { id: 'us', label: 'US Standard ($2.95 under $15 · 20% on $15+)', rate: 0.2, flatUnder15: 2.95, currency: '$', currencyCode: 'USD', regionLabel: 'US (USD)' },
      { id: 'ca', label: 'Canada (C$3.95 under C$20 · 20% on C$20+)', rate: 0.2, flatUnder15: 3.95, currency: 'C$', currencyCode: 'CAD', regionLabel: 'Canada (CAD)' },
    ],
    feeRows: [
      ['Sales Under $15 (US) / C$20 (CA)', '$2.95 USD flat (C$3.95 CAD flat)'],
      ['Sales $15+ (US) / C$20+ (CA)', '20% flat commission'],
      ['Payment Processing', 'Included in Poshmark commission'],
      ['Listing Fee', '$0.00 (Free to list)'],
    ],
    faqs: [
      {
        q: 'How much does Poshmark take from a $50 sale in 2026?',
        a: 'On any US sale of $15 or more, Poshmark takes a flat 20% commission—so on a $50 sale, Poshmark takes $10.00 and you keep $40.00 before item cost or shipping discounts.',
      },
      {
        q: 'Why does Poshmark charge $2.95 on sales under $15?',
        a: 'Poshmark applies a $2.95 minimum flat fee on US orders under $15 to cover payment processing and marketplace support. At exactly $15.00, the 20% tier ($3.00) begins.',
      },
      {
        q: 'Who pays for shipping on Poshmark?',
        a: 'Buyers normally pay for the prepaid USPS Priority Mail label. If you send an Offer to Likers with a shipping discount, enter only the portion you cover in "Your Shipping Cost".',
      },
    ],
  },
  {
    slug: 'mercari-fee-calculator',
    id: 'mercari',
    shortName: 'Mercari',
    badge: '10% Seller Fee',
    color: '#4f46e5',
    title: 'Mercari Fee Calculator (2026) — 10% Selling Fee & Profit',
    metaDescription:
      'Updated 2026 Mercari seller fee calculator. Calculate Mercari’s flat 10% selling fee, shipping costs, COGS, net profit, and target listing price.',
    h1: 'Mercari Seller Fee & Profit Calculator',
    subtitle:
      'Calculate Mercari’s updated 10% flat seller fee, prepaid shipping label costs, and exact take-home profit before you list.',
    defaults: {
      salePrice: 38.0,
      shippingCharged: 0,
      itemCost: 11.0,
      shippingCost: 5.99,
      extraPercent: 0,
      extraLabel: 'Offer / Promote Discount (%)',
      extraHelp: 'Optional % buffer for Mercari Promote or Offer to Likers',
      category: 'standard',
    },
    categories: [
      { id: 'standard', label: 'Mercari US Standard (10% Flat Selling Fee)', rate: 0.1 },
    ],
    feeRows: [
      ['Mercari Selling Fee (US)', '10% of item price + buyer-paid shipping'],
      ['Payment Processing', 'Included (no separate 2.9% fee)'],
      ['Direct Deposit Transfer', '$0.00 (ACH) · $3.00 Instant Pay'],
      ['Listing Fee', '$0.00'],
    ],
    faqs: [
      {
        q: 'What is Mercari’s selling fee in 2026?',
        a: 'Mercari US charges sellers a flat 10% selling fee with no separate payment processing surcharge, keeping fee math straightforward.',
      },
      {
        q: 'Does Mercari charge a fee to cash out?',
        a: 'Standard ACH direct deposit transfers are free ($0), while Instant Pay to a debit card carries a small $3 flat transfer fee.',
      },
    ],
  },
  {
    slug: 'vinted-fee-calculator',
    id: 'vinted',
    shortName: 'Vinted',
    badge: '0% Seller Fee',
    color: '#09b1ba',
    title: 'Vinted Fee & Profit Calculator (2026) — 0% Selling Fee',
    metaDescription:
      'Free 2026 Vinted profit calculator. Sellers pay 0% selling fees—calculate your net profit after item cost, packaging, optional Bump fees, and bundle discounts.',
    h1: 'Vinted Seller Profit Calculator',
    subtitle:
      'Vinted charges sellers 0% selling fees—calculate your real take-home margin after sourcing costs, packaging, bundle discounts, and optional Bump promotion.',
    defaults: {
      salePrice: 26.0,
      shippingCharged: 0,
      itemCost: 6.5,
      shippingCost: 0.75,
      extraPercent: 0,
      extraLabel: 'Bundle Discount / Bump Buffer (%)',
      extraHelp: 'Optional % buffer for bundle discounts or paid Item Bumps',
      category: 'standard',
    },
    categories: [
      { id: 'standard', label: 'Vinted Standard (0% Seller Fee)', rate: 0 },
    ],
    feeRows: [
      ['Vinted Selling Fee', '0% (Buyer pays Buyer Protection fee)'],
      ['Payment Processing', '$0.00 for sellers'],
      ['Shipping Label', 'Paid by buyer at checkout'],
      ['Optional Item Bump / Spotlight', 'Optional paid promotion'],
    ],
    faqs: [
      {
        q: 'Does Vinted really charge 0% to sellers?',
        a: 'Yes! On Vinted, sellers keep 100% of the listed sale price because the Buyer Protection fee and shipping are paid by the buyer at checkout.',
      },
      {
        q: 'What costs should Vinted sellers still track?',
        a: 'Always factor in your sourcing cost (COGS), poly mailers/tape, and any bundle discounts or paid Item Bumps so you know your true net profit.',
      },
    ],
  },
  {
    slug: 'shopify-fee-calculator',
    id: 'shopify',
    shortName: 'Shopify',
    badge: 'Own Store',
    color: '#95bf47',
    title: 'Shopify Fee Calculator (2026) — Payments & Profit Margin',
    metaDescription:
      'Free 2026 Shopify profit & fee calculator. Compare Basic (2.9% + $0.30), Grow (2.7% + $0.30), and Advanced (2.5% + $0.30) payment rates and net margins.',
    h1: 'Shopify Fee & Profit Margin Calculator',
    subtitle:
      'Compare Shopify Payments processing fees across Basic, Grow, and Advanced plans—plus ad spend / CPA % and exact net profit per order.',
    defaults: {
      salePrice: 59.0,
      shippingCharged: 6.95,
      itemCost: 16.0,
      shippingCost: 5.5,
      extraPercent: 15,
      extraLabel: 'Ad Spend / Marketing CPA (%)',
      extraHelp: 'Estimated Meta/TikTok/Google ad spend as % of order value (set 0 for organic)',
      category: 'basic',
    },
    categories: [
      { id: 'basic', label: 'Shopify Basic (2.9% + $0.30 online)', rate: 0.029, fixed: 0.3 },
      { id: 'grow', label: 'Shopify Grow (2.7% + $0.30 online)', rate: 0.027, fixed: 0.3 },
      { id: 'advanced', label: 'Shopify Advanced (2.5% + $0.30 online)', rate: 0.025, fixed: 0.3 },
    ],
    feeRows: [
      ['Shopify Basic Online Rate', '2.9% + $0.30 per card transaction'],
      ['Shopify Grow Online Rate', '2.7% + $0.30 per card transaction'],
      ['Shopify Advanced Online Rate', '2.5% + $0.30 per card transaction'],
      ['3rd-Party Gateway Surcharge', '0% with Shopify Payments (0.6%–2% if external)'],
    ],
    faqs: [
      {
        q: 'How much are Shopify transaction fees in 2026?',
        a: 'When using Shopify Payments, there is $0 extra transaction fee—you only pay standard credit card processing: 2.9% + $0.30 on Basic, 2.7% + $0.30 on Grow, or 2.5% + $0.30 on Advanced.',
      },
      {
        q: 'Is Shopify cheaper than eBay or Etsy?',
        a: 'Per order, Shopify’s 2.9% + $0.30 is much lower than eBay’s 13.6% or Etsy’s ~9.5%, though you bring your own traffic—use the Ad Spend % field above to compare true profit.',
      },
    ],
  },
  {
    slug: 'amazon-fba-fee-calculator',
    id: 'amazon',
    shortName: 'Amazon FBA',
    badge: '#1 Volume',
    color: '#ff9900',
    title: 'Amazon FBA Fee Calculator (2026) — Referral, FBA & Profit',
    metaDescription:
      'Free 2026 Amazon FBA seller fee calculator. Estimate referral fees (15% standard / 8% electronics), FBA fulfillment fees, PPC ad spend, net profit, and ROI.',
    h1: 'Amazon FBA Fee & Profit Calculator',
    subtitle:
      'Calculate Amazon US referral fees, estimated FBA fulfillment pick-and-pack fees, PPC ACoS %, and real net profit margin before sourcing inventory.',
    defaults: {
      salePrice: 39.99,
      shippingCharged: 0,
      itemCost: 9.5,
      shippingCost: 1.5,
      extraPercent: 10,
      extraLabel: 'Amazon PPC Ad Spend / ACoS (%)',
      extraHelp: 'Estimated PPC ad spend as % of sales (set 0 for organic-only)',
      category: 'standard_small',
    },
    categories: [
      { id: 'standard_small', label: 'Standard 15% + Small FBA ($3.22)', rate: 0.15, fixed: 3.22 },
      { id: 'standard_large', label: 'Standard 15% + Large FBA ($5.40)', rate: 0.15, fixed: 5.4 },
      { id: 'electronics', label: 'Consumer Electronics 8% + FBA ($4.75)', rate: 0.08, fixed: 4.75 },
      { id: 'apparel', label: 'Apparel & Accessories 17% + FBA ($4.10)', rate: 0.17, fixed: 4.1 },
      { id: 'fbm', label: 'FBM Self-Fulfilled (15% Referral Only)', rate: 0.15, fixed: 0 },
    ],
    feeRows: [
      ['Amazon Referral Fee (Most Categories)', '15% of total sale price (8% Consumer Electronics, 17% Apparel)'],
      ['FBA Fulfillment Fee (Small Standard)', 'Starts around $3.22 per unit'],
      ['FBA Fulfillment Fee (Large Standard)', 'Starts around $4.75 – $5.40+ depending on weight'],
      ['Amazon PPC / Storage Buffer', 'Optional: set your target ACoS % above'],
    ],
    faqs: [
      {
        q: 'How much does Amazon FBA take on a $40 product in 2026?',
        a: 'On a $40 standard-category product, Amazon takes a 15% referral fee ($6.00) plus an FBA fulfillment fee (typically $3.22–$5.40 depending on size/weight), totaling roughly $9.22–$11.40 before COGS and PPC.',
      },
      {
        q: 'What is the difference between FBA and FBM fees?',
        a: 'Both FBA and FBM pay the same Amazon referral fee (usually 15%). With FBA, Amazon charges a fulfillment fee to pick, pack, and ship; with FBM, you skip the FBA fee and enter your own carrier label cost in "Your Shipping Cost".',
      },
    ],
  },
  {
    slug: 'stripe-fee-calculator',
    id: 'stripe',
    shortName: 'Stripe',
    badge: 'SaaS & Web',
    color: '#635bff',
    title: 'Stripe Fee Calculator (2026) — 2.9% + $0.30 & Reverse',
    metaDescription:
      'Free 2026 Stripe processing fee calculator. Calculate US domestic (2.9% + $0.30), international cards (+1.5%), Stripe Billing, and exact invoice totals.',
    h1: 'Stripe Fee & Net Payout Calculator',
    subtitle:
      'Instantly calculate Stripe’s 2.9% + $0.30 card fee, international card surcharges, and use the Reverse Solver to know exactly how much to charge.',
    defaults: {
      salePrice: 100.0,
      shippingCharged: 0,
      itemCost: 0,
      shippingCost: 0,
      extraPercent: 0,
      extraLabel: 'International / Currency Conversion (%)',
      extraHelp: 'Add 1.5% for international cards (+1% if currency conversion is required)',
      category: 'us_card',
    },
    categories: [
      { id: 'us_card', label: 'US Standard Online Card (2.9% + $0.30)', rate: 0.029, fixed: 0.3 },
      { id: 'manual', label: 'Manually Keyed / Virtual Terminal (3.4% + $0.30)', rate: 0.034, fixed: 0.3 },
      { id: 'link_ach', label: 'ACH Direct Debit (0.8%, capped at $5)', rate: 0.008, fixed: 0, cap: 5 },
      { id: 'uk_card', label: 'UK Standard Card (1.5% + £0.20)', rate: 0.015, fixed: 0.2, currency: '£', currencyCode: 'GBP', regionLabel: 'UK (GBP)' },
    ],
    feeRows: [
      ['US Domestic Card Payments', '2.9% + $0.30 per successful charge'],
      ['International Card Surcharge', '+1.5% additional fee'],
      ['Currency Conversion', '+1.0% if conversion is required'],
      ['ACH Direct Debit', '0.8% (capped at $5.00 max)'],
    ],
    faqs: [
      {
        q: 'How much does Stripe take from $100 in 2026?',
        a: 'For a US domestic card payment of $100, Stripe charges 2.9% + $0.30 = $3.20, leaving you with $96.80 net payout.',
      },
      {
        q: 'How much should I charge to receive exactly $100 after Stripe fees?',
        a: 'Type 100 in the Reverse Target Profit box above—to net exactly $100.00 at 2.9% + $0.30, you should charge $103.30.',
      },
    ],
  },
  {
    slug: 'stockx-fee-calculator',
    id: 'stockx',
    shortName: 'StockX',
    badge: 'Sneakers',
    color: '#006340',
    title: 'StockX Seller Fee Calculator (2026) — Seller Levels & Payout',
    metaDescription:
      'Free 2026 StockX seller fee calculator. Compare Level 1 (9%) to Level 5 (7%) transaction fees, 3% payment processing, shipping, and exact net payout.',
    h1: 'StockX Seller Fee & Payout Calculator',
    subtitle:
      'Calculate your exact StockX sneaker & streetwear payout across Seller Levels 1–5, plus the 3% payment processing fee and flat shipping.',
    defaults: {
      salePrice: 240.0,
      shippingCharged: 0,
      itemCost: 160.0,
      shippingCost: 4.0,
      extraPercent: 0,
      extraLabel: 'Extra Promo / Tax Buffer (%)',
      extraHelp: 'Optional % buffer (enter 0 for standard StockX ask)',
      category: 'lvl1',
    },
    categories: [
      { id: 'lvl1', label: 'Seller Level 1 (9% Fee + 3% Processing)', rate: 0.09, procRate: 0.03 },
      { id: 'lvl2', label: 'Seller Level 2 (8.5% Fee + 3% Processing)', rate: 0.085, procRate: 0.03 },
      { id: 'lvl3', label: 'Seller Level 3 (8% Fee + 3% Processing)', rate: 0.08, procRate: 0.03 },
      { id: 'lvl4', label: 'Seller Level 4 (7.5% Fee + 3% Processing)', rate: 0.075, procRate: 0.03 },
      { id: 'lvl5', label: 'Seller Level 5 (7% Fee + 3% Processing)', rate: 0.07, procRate: 0.03 },
    ],
    feeRows: [
      ['Transaction Fee (Level 1 → Level 5)', '9.0% down to 7.0% based on quarterly volume'],
      ['Payment Processing Fee', '3.0% of sale price'],
      ['US Seller Shipping Fee', 'Typically $4.00 per item (enter in Shipping Cost)'],
      ['Listing Fee', '$0.00 (Free to place Asks)'],
    ],
    faqs: [
      {
        q: 'What is the total StockX seller fee for a new Level 1 seller?',
        a: 'A Level 1 seller pays 9% transaction fee + 3% payment processing = 12% total, plus flat seller shipping (typically $4 in the US).',
      },
      {
        q: 'How do I lower my StockX seller fee?',
        a: 'Selling more volume or dollar value per quarter upgrades you from Level 1 (9%) up to Level 5 (7%), saving 2% on every sneaker or collectible sold.',
      },
    ],
  },
  {
    slug: 'grailed-fee-calculator',
    id: 'grailed',
    shortName: 'Grailed',
    badge: 'Streetwear',
    color: '#111827',
    title: 'Grailed Fee Calculator (2026) — 9% Commission & Payout',
    metaDescription:
      'Free 2026 Grailed seller fee calculator. Calculate Grailed’s 9% flat commission, 3.49% + $0.49 payment processing, shipping, and real net profit.',
    h1: 'Grailed Seller Fee & Profit Calculator',
    subtitle:
      'Calculate Grailed’s 9% marketplace commission plus 3.49% + $0.49 payment processing (or 4.99% international) so you price designer & vintage pieces accurately.',
    defaults: {
      salePrice: 120.0,
      shippingCharged: 12.0,
      itemCost: 45.0,
      shippingCost: 10.0,
      extraPercent: 0,
      extraLabel: 'Offer / Bump Discount Buffer (%)',
      extraHelp: 'Optional % buffer for binding offers or price drops',
      category: 'us',
    },
    categories: [
      { id: 'us', label: 'US Domestic (9% Commission + 3.49% + $0.49)', rate: 0.09, procRate: 0.0349, fixed: 0.49 },
      { id: 'intl', label: 'International (9% Commission + 4.99% + $0.49)', rate: 0.09, procRate: 0.0499, fixed: 0.49 },
    ],
    feeRows: [
      ['Grailed Commission', '9.0% of total sale (Item + Shipping)'],
      ['Payment Processing (US Domestic)', '3.49% + $0.49'],
      ['Payment Processing (International)', '4.99% + $0.49'],
      ['Listing Fee', '$0.00'],
    ],
    faqs: [
      {
        q: 'How much does Grailed take from a domestic US sale?',
        a: 'For US domestic orders, Grailed takes a 9% commission plus 3.49% + $0.49 payment processing—12.49% + $0.49 total.',
      },
      {
        q: 'Does Grailed charge commission on shipping?',
        a: 'Yes, both the 9% Grailed commission and payment processing fee are calculated on the full order total including buyer-paid shipping.',
      },
    ],
  },
  {
    slug: 'temu-seller-fee-calculator',
    id: 'temu',
    shortName: 'Temu Seller',
    badge: 'Fast Growing',
    color: '#fb7701',
    title: 'Temu Seller Fee Calculator (2026) — Commission & Margin',
    metaDescription:
      'Free 2026 Temu Local Seller fee & profit calculator. Estimate commission tiers, shipping subsidy, product COGS, ad spend, and net margin.',
    h1: 'Temu Seller Fee & Profit Calculator',
    subtitle:
      'Model your Temu US/EU local seller margins—factor in category commission rates, fulfillment shipping, product COGS, and promo discounts.',
    defaults: {
      salePrice: 24.99,
      shippingCharged: 0,
      itemCost: 7.5,
      shippingCost: 4.5,
      extraPercent: 5,
      extraLabel: 'Promo / Coupon / Ad Spend (%)',
      extraHelp: 'Optional % buffer for Temu campaign discounts or ads',
      category: 'local_low',
    },
    categories: [
      { id: 'local_low', label: 'Local Seller Standard Tier (5% Commission)', rate: 0.05 },
      { id: 'local_std', label: 'Standard Marketplace Tier (8% Commission)', rate: 0.08 },
      { id: 'local_zero', label: 'New Seller Promo Period (0% Commission)', rate: 0 },
    ],
    feeRows: [
      ['Temu Local Seller Commission', '0% promo up to 5%–8% depending on category & program'],
      ['Listing / Monthly Store Fee', '$0.00'],
      ['Payment Processing', 'Included in platform settlement'],
      ['Fulfillment Shipping', 'Seller-fulfilled local warehouse label (enter in Shipping Cost)'],
    ],
    faqs: [
      {
        q: 'What fees do Temu Local Sellers pay in 2026?',
        a: 'Temu charges $0 monthly subscription and $0 listing fees. Depending on your region and category agreement, commission typically ranges from 0% promotional rates to 5%–8%, with sellers covering local fulfillment shipping.',
      },
      {
        q: 'How should I price items for Temu’s competitive marketplace?',
        a: 'Enter your product COGS and actual local shipping cost, then use the Reverse Target Profit box to find the lowest retail price that still hits your target dollar profit per order.',
      },
    ],
  },
  {
    slug: 'walmart-seller-fee-calculator',
    id: 'walmart',
    shortName: 'Walmart',
    badge: 'US #2 Market',
    color: '#0071dc',
    title: 'Walmart Seller Fee Calculator (2026) — Referral, WFS & Profit',
    metaDescription:
      'Free 2026 Walmart Marketplace seller fee calculator. Estimate referral fees (8%–15%), WFS fulfillment fees, Walmart Connect ads, net profit, and ROI.',
    h1: 'Walmart Seller & WFS Fee Calculator',
    subtitle:
      'Calculate Walmart Marketplace US referral fees ($0 monthly fee), WFS pick-and-pack fulfillment costs, Walmart Connect ad spend, and exact net margin.',
    defaults: {
      salePrice: 34.99,
      shippingCharged: 0,
      itemCost: 9.0,
      shippingCost: 1.5,
      extraPercent: 8,
      extraLabel: 'Walmart Connect Ad Spend (%)',
      extraHelp: 'Optional PPC ad budget as % of sales (set 0 for organic)',
      category: 'standard_wfs',
    },
    categories: [
      { id: 'standard_wfs', label: 'Standard 15% + WFS Small ($3.45)', rate: 0.15, fixed: 3.45 },
      { id: 'standard_wfs_lg', label: 'Standard 15% + WFS Standard ($5.45)', rate: 0.15, fixed: 5.45 },
      { id: 'electronics_wfs', label: 'Consumer Electronics 8% + WFS ($4.95)', rate: 0.08, fixed: 4.95 },
      { id: 'beauty_low', label: 'Beauty / Grocery Under $10 (8% Referral)', rate: 0.08, fixed: 3.45 },
      { id: 'self_fulfilled', label: 'Seller-Fulfilled (15% Referral Only)', rate: 0.15, fixed: 0 },
    ],
    feeRows: [
      ['Walmart Referral Fee (Most Categories)', '15% of total sale price (8% Consumer Electronics & Beauty under $10)'],
      ['WFS Fulfillment Fee (≤ 1 lb)', 'Starts at $3.45 per unit'],
      ['WFS Fulfillment Fee (2–3 lb)', 'Starts around $4.95 – $5.45 per unit'],
      ['Monthly / Setup Subscription Fee', '$0.00 (no monthly store fee unlike Amazon Pro)'],
    ],
    faqs: [
      {
        q: 'How much does Walmart Marketplace charge sellers in 2026?',
        a: 'Walmart charges $0 monthly subscription fee and only takes a category referral fee (typically 15%, or 8% for consumer electronics) plus optional WFS fulfillment fees starting at $3.45.',
      },
      {
        q: 'Is Walmart WFS cheaper than Amazon FBA?',
        a: 'Walmart WFS has simpler weight-based tiers and no $39.99/month professional seller subscription, making it very competitive for mid-sized US SKUs—compare both side by side using the homepage simulator.',
      },
    ],
  },
];

const COMPARISONS = [
  {
    slug: 'amazon-fba-vs-walmart-wfs-fees',
    title: 'Amazon FBA vs Walmart WFS Fees (2026) — Live Profit Comparison',
    metaDescription:
      'Compare 2026 Amazon FBA vs Walmart WFS seller fees side by side. See referral fees, fulfillment pick-and-pack costs, monthly fees, and exact net profit per order.',
    h1: 'Amazon FBA vs Walmart WFS Fees (2026)',
    subtitle:
      'Enter your sale price and product cost once to compare Amazon FBA and Walmart Fulfillment Services (WFS) net profit side by side.',
    platformIds: ['amazon', 'walmart'],
    defaultPrice: 39.99,
    defaultCost: 9.5,
    defaultShip: 1.5,
    verdict:
      'Both Amazon and Walmart charge a standard 15% referral fee on most categories (8% on consumer electronics). Amazon FBA wins on small lightweight units ($3.22 vs $3.45 WFS base), while Walmart Marketplace charges $0/month subscription (saving $39.99/mo vs Amazon Pro) and simpler weight-tier fulfillment.',
    rows: [
      ['Monthly Subscription Fee', '$39.99/mo (Pro) or $0.99/item', '$0.00/mo'],
      ['Standard Referral Fee', '15% (8% Electronics, 17% Apparel)', '15% (8% Electronics & Beauty <$10)'],
      ['Small Standard Fulfillment', 'Starts at $3.22/unit', 'Starts at $3.45/unit (≤ 1 lb)'],
      ['Large Standard Fulfillment', '~$4.75 – $5.40+/unit', '~$4.95 – $5.45/unit (2–3 lb)'],
      ['Payment Processing', 'Included in referral fee', 'Included in referral fee'],
    ],
    faqs: [
      {
        q: 'Is Walmart WFS cheaper than Amazon FBA in 2026?',
        a: 'Per unit under 1 lb, Amazon FBA starts slightly lower ($3.22 vs $3.45), but Walmart charges $0 monthly subscription fee (saving $39.99/month) and avoids some of Amazon’s complex dimensional/inbound placement surcharges.',
      },
      {
        q: 'Which has higher profit margins: Amazon FBA or Walmart?',
        a: 'Net per-unit fees are usually within $0.25–$0.60 of each other. Advertising ACoS is often lower on Walmart Connect due to less competition, while Amazon drives much higher daily search volume.',
      },
    ],
  },
  {
    slug: 'tiktok-shop-vs-etsy-fees',
    title: 'TikTok Shop vs Etsy Seller Fees (2026) — Profit & Fee Comparison',
    metaDescription:
      'Compare 2026 TikTok Shop (6% referral, $0 listing) vs Etsy (6.5% + 3% + $0.45) seller fees. Live side-by-side profit calculator for US creators and POD sellers.',
    h1: 'TikTok Shop vs Etsy Seller Fees (2026)',
    subtitle:
      'See exactly how much more you keep on TikTok Shop vs Etsy per order—including Etsy’s listing, transaction, and payment processing fees.',
    platformIds: ['tiktok', 'etsy'],
    defaultPrice: 34.99,
    defaultCost: 10,
    defaultShip: 4.5,
    verdict:
      'On pure marketplace fees, TikTok Shop (6% all-in, $0 listing) beats Etsy (~9.5% + $0.45) by roughly $1.50–$2.50 on a $35–$50 order. Etsy still wins for evergreen search intent and handmade/digital products without needing short-form video or affiliate commissions.',
    rows: [
      ['Referral / Transaction Fee', '6.0% (US Standard)', '6.5% of sale + shipping'],
      ['Payment Processing Fee', 'Included ($0 extra)', '3.0% + $0.25 (US)'],
      ['Listing Fee', '$0.00', '$0.20 per listing / renewal'],
      ['Optional Growth Cost', 'Affiliate commission (10%–20%)', 'Offsite Ads (12%–15% if triggered)'],
      ['Best Fit', 'Impulse, viral, trending physical goods', 'Handmade, personalized, POD & digital'],
    ],
    faqs: [
      {
        q: 'How much cheaper is TikTok Shop than Etsy in 2026?',
        a: 'On a $40 order, TikTok Shop takes 6% ($2.40) while Etsy takes roughly 9.5% + $0.45 ($4.25)—making TikTok Shop about $1.85 cheaper per order before affiliate or ad spend.',
      },
      {
        q: 'Does TikTok Shop charge a separate payment processing fee?',
        a: 'No. Unlike Etsy, which charges 3.0% + $0.25 on top of its 6.5% transaction fee, TikTok Shop bundles payment processing into its 6% US referral fee.',
      },
    ],
  },
  {
    slug: 'stripe-vs-paypal-fees',
    title: 'Stripe vs PayPal Fees (2026) — Exact Processing Cost Comparison',
    metaDescription:
      'Compare 2026 Stripe (2.9% + $0.30) vs PayPal (2.99% + $0.49) merchant fees. Live side-by-side calculator for freelancers, SaaS founders, and online stores.',
    h1: 'Stripe vs PayPal Fees (2026)',
    subtitle:
      'Compare exact US card processing fees on Stripe vs PayPal for any invoice or order amount.',
    platformIds: ['stripe', 'paypal'],
    defaultPrice: 100,
    defaultCost: 0,
    defaultShip: 0,
    verdict:
      'Stripe (2.9% + $0.30) is consistently cheaper than PayPal Standard Goods & Services (2.99% + $0.49) and PayPal Checkout (3.49% + $0.49) on every US domestic transaction—saving $0.28 per $100 order ($280 per 1,000 orders).',
    rows: [
      ['US Standard Card / Goods Rate', '2.9% + $0.30', '2.99% + $0.49 (3.49% Checkout)'],
      ['Fee on a $100 Payment', '$3.20 (Net $96.80)', '$3.48 (Net $96.52)'],
      ['International Card Surcharge', '+1.5% (+1% FX if needed)', '+1.5% (+3–4% FX spread)'],
      ['ACH / Bank Debit', '0.8% (capped at $5.00)', 'Varies by PayPal business tier'],
      ['Best Fit', 'SaaS, Shopify/custom checkout, APIs', 'Buyer trust, quick freelance invoices'],
    ],
    faqs: [
      {
        q: 'Which is cheaper in 2026: Stripe or PayPal?',
        a: 'Stripe is cheaper on virtually all US online card transactions: 2.9% + $0.30 vs PayPal’s 2.99% + $0.49 (Goods & Services) or 3.49% + $0.49 (PayPal Checkout).',
      },
      {
        q: 'How much do I save switching from PayPal to Stripe on $10,000/month?',
        a: 'At 200 orders averaging $50 ($10,000/mo), Stripe costs $350 vs PayPal Goods & Services at $397—saving $47/month ($564/year), or even more vs PayPal Checkout.',
      },
    ],
  },
  {
    slug: 'ebay-vs-poshmark-vs-depop-fees',
    title: 'eBay vs Poshmark vs Depop Fees (2026) — Reseller Profit Comparison',
    metaDescription:
      'Compare 2026 eBay (13.6% + $0.40), Poshmark (20%), and Depop (0% selling fee + 3.3% + $0.45) side by side. See which reselling app pays the highest net profit.',
    h1: 'eBay vs Poshmark vs Depop Fees (2026)',
    subtitle:
      'Cross-listing clothes, sneakers, or vintage? Compare your real take-home payout across eBay, Poshmark, and Depop in one click.',
    platformIds: ['depop', 'ebay', 'poshmark'],
    defaultPrice: 49.99,
    defaultCost: 12,
    defaultShip: 5,
    verdict:
      'Depop delivers the highest take-home profit in 2026 thanks to its 0% US/UK selling fee (only 3.3% + $0.45 payment processing). eBay sits in the middle (~13.6% + $0.40) with the largest buyer pool, while Poshmark takes a flat 20% ($2.95 under $15) in exchange for simple flat-rate USPS Priority shipping.',
    rows: [
      ['Selling / Commission Fee', '0% (US / UK)', '13.6% (most categories)', '20% ($2.95 under $15)'],
      ['Payment Processing', '3.3% + $0.45', 'Included + $0.40/order', 'Included'],
      ['Fee on a $50 Sale', '~$2.10', '~$7.20', '$10.00'],
      ['Listing Fee', '$0.00', '$0.00 (250 free/mo)', '$0.00'],
      ['Best Fit', 'Streetwear, Y2K, vintage fashion', 'Everything, collectibles, high-volume', 'Branded women’s/men’s fashion'],
    ],
    faqs: [
      {
        q: 'Which reselling app takes the lowest fees in 2026?',
        a: 'Among Depop, eBay, and Poshmark, Depop takes the lowest seller fees (0% selling fee + 3.3% + $0.45 payment processing). Vinted also charges 0% seller fees.',
      },
      {
        q: 'How much more do I make selling a $50 jacket on Depop vs Poshmark?',
        a: 'On a $50 sale, Depop fees are ~$2.10 compared to Poshmark’s $10.00—meaning you keep roughly $7.90 more per order on Depop before shipping.',
      },
    ],
  },
  {
    slug: 'shopify-vs-amazon-fba-fees',
    title: 'Shopify vs Amazon FBA Fees (2026) — Direct Store vs Marketplace',
    metaDescription:
      'Compare 2026 Shopify (2.9% + $0.30) vs Amazon FBA (15% referral + FBA fulfillment) profit margins. See how much ad spend Shopify can afford vs Amazon fees.',
    h1: 'Shopify vs Amazon FBA Fees (2026)',
    subtitle:
      'Compare direct-to-consumer Shopify card fees against Amazon’s 15% referral + FBA fulfillment fees to see your true break-even ad budget.',
    platformIds: ['shopify', 'amazon'],
    defaultPrice: 49.99,
    defaultCost: 14,
    defaultShip: 5,
    verdict:
      'Shopify’s per-order fee (2.9% + $0.30) is dramatically lower than Amazon FBA (15% + $3.22–$5.40 fulfillment)—leaving ~$9–$11 extra per $50 order that you can put toward Meta/Google ads or repeat-customer email marketing.',
    rows: [
      ['Platform Referral Fee', '0% (with Shopify Payments)', '15% standard (8% Electronics)'],
      ['Payment Processing', '2.9% + $0.30 (Basic)', 'Included in referral fee'],
      ['Fulfillment', 'Self-ship or 3PL', 'FBA starts at $3.22 – $5.40+/unit'],
      ['Monthly Store Plan', 'From $39/mo (Basic)', '$39.99/mo (Professional)'],
      ['Customer Ownership', '100% (emails, pixels, repeat buyers)', 'Amazon owns the customer'],
    ],
    faqs: [
      {
        q: 'How much lower are Shopify fees than Amazon FBA on a $50 product?',
        a: 'On a $50 order, Shopify Basic takes $1.75 (2.9% + $0.30), while Amazon FBA takes $7.50 referral + ~$3.22–$5.40 fulfillment ($10.72–$12.90 total)—a ~$9 to $11 difference per order.',
      },
      {
        q: 'Should beginners start on Shopify or Amazon FBA in 2026?',
        a: 'Amazon FBA provides built-in buyer search traffic at a higher per-order fee; Shopify keeps much higher gross margin per order and builds brand equity, but requires driving your own traffic.',
      },
    ],
  },
];

module.exports = { SITE, AFFILIATES, PLATFORMS, COMPARISONS };
