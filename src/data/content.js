// ALL text on the page lives here, in one place: changing wording, prices or testimonials
// only means editing this file. Images are optimised WebP files in public/images/
// (made by `npm run images` from source-images/). This file is plain JS so that script can read it too.

export const heroSlides = [
  { title: 'Real Estate Photography', subtitle: 'Better Pictures Attract More Clients', slug: 'realestate' },
  { title: 'Maternity Photography', subtitle: 'Cherish The Beauty Of Motherhood', slug: 'maternity', crop: 'top' },
  { title: 'Corporate Portraits', subtitle: 'Professional Pictures Build Trust', slug: 'corporate' },
  { title: 'Interior Photography', subtitle: 'Turn Your Spaces Into Stories', slug: 'interior' },
  { title: 'Event Photography', subtitle: 'Capture Every Celebration', slug: 'event' },
  { title: 'Baby Shower Photography', subtitle: 'Moments You Will Cherish Forever', slug: 'babyshower' },
  { title: 'Food Photography', subtitle: 'Make Your Menu Look Delicious', slug: 'food', crop: 'bottom' },
  { title: 'Product Photography', subtitle: 'Sell More With Stunning Shots', slug: 'product' },
  { title: 'Pre Wedding Photography', subtitle: 'Your Love Story, Frame By Frame', slug: 'prewedding' },
  { title: 'Kids Photography', subtitle: 'Little Smiles, Big Memories', slug: 'kids' },
  { title: 'Proposal Photography', subtitle: 'Say Yes To Perfect Pictures', slug: 'proposal' },
]

export const categories = [
  { name: 'Event', icon: '/images/categories/event.webp', price: 1999 },
  { name: 'Product', icon: '/images/categories/product.webp', price: 1999 },
  { name: 'Food', icon: '/images/categories/food.webp', price: 1999 },
  { name: 'Real Estate', icon: '/images/categories/realestate.webp', price: 1999 },
  { name: 'Pre Wedding', icon: '/images/categories/prewedding.webp', price: 1999 },
  { name: 'Portrait', icon: '/images/categories/portrait.webp', price: 1999 },
  { name: 'Proposal', icon: '/images/categories/proposal.webp', price: 1999 },
  { name: 'Maternity', icon: '/images/categories/maternity.webp', price: 1999 },
  { name: 'Kids', icon: '/images/categories/kids.webp', price: 1999 },
  { name: 'Video', icon: '/images/categories/video.webp', price: 2999 },
]

export const stats = [
  { value: '4.8', label: 'Avrage rating' },
  { value: '500+', label: 'Verified Photographers' },
  { value: '1500+', label: 'Happy Customers' },
  { value: null, label: 'no adv payment' },
]

export const shots = [
  { tag: 'Maternity photography', title: 'Capturing the essence of love in every Snapzo frame', img: '/images/shots/shot1.webp' },
  { tag: 'Maternity photography', title: 'Capturing the beauty of motherhood in every frame', img: '/images/shots/shot2.webp' },
  { tag: 'Corporate portraits', title: 'Capturing professionalism, one click at a time', img: '/images/shots/shot3.webp' },
  { tag: 'Interior photography', title: 'Transforming spaces into visual stories of design', img: '/images/shots/shot4.webp' },
  { tag: 'Event photography', title: '"Capturing life\'s celebrations: event photography brilliance."', img: '/images/shots/shot5.webp' },
]

export const storyTarun = [
  'Spent hours on finding a Photographer',
  'Negotiated endlessly',
  'Took too many follow ups',
  'Got trapped in a fraud scheme',
  'Photographer ditched last minute',
  'Stuck with blurry photos and ruined moment',
]

export const storyVarun = [
  'Instant Booking',
  'Saved time with fixed and affordable prices',
  'Tracked his Photographer in real-time',
  'Got updates via all in real-time',
  'Made no advance payment',
  'Got superb quality photos within 48 hours',
]

export const testimonials = [
  { name: 'Kanishq aggarwal', img: '/images/avatar.webp', text: "Snapzo transformed our get-together into an unforgettable memory. The photographer perfectly caught the spontaneous moments, laughter, and candid conversations among friends and family. It's incredible how Snapzo turned everyday moments into cherished photographs that we'll cherish for years to come." },
  { name: 'Priya Sharma', initials: 'PS', text: 'Booked a maternity shoot in two minutes. The photographer arrived on time, was super patient, and the photos came within 48 hours. Absolutely loved the experience!' },
  { name: 'Rohit Mehra', initials: 'RM', text: 'We needed product shots for our new store launch. Fixed pricing, no advance payment and great quality. Snapzo is now our go-to for every shoot.' },
]

export const stepsLeft = [
  { icon: 'userPlus', label: 'Sign Up' },
  { icon: 'grid', label: 'Choose Category' },
  { icon: 'file', label: 'Add shoot Details' },
  { icon: 'userCheck', label: 'A Photographer' },
]

export const stepsRight = [
  { icon: 'mapPin', label: 'Track Photographer' },
  { icon: 'camera', label: 'Get Clicked' },
  { icon: 'card', label: 'Pay Online' },
  { icon: 'download', label: 'Download Photos' },
]

export const pricing = [
  { type: 'Photography', icon: 'camera', price: 1999, notes: ['₹599 per additional hours', '₹18/km convinience fee (max-₹300)'] },
  { type: 'Videography', icon: 'video', price: 1999, notes: ['₹599 per additional hours', '₹18/km convinience fee (max-₹300)'], dark: true },
]

export const faqs = [
  { q: 'Can I book a photographer instantly?', a: 'Yes. Pick a category, add your shoot details and a verified photographer is assigned to you instantly — no calls or negotiations needed.' },
  { q: 'What are the basic charges per shoot?', a: 'Photography and videography shoots start at ₹1999. Additional hours are ₹599 each, plus a convenience fee of ₹18/km (max ₹300).' },
  { q: 'Do I need to pay in advance?', a: 'No. Snapzo never asks for an advance payment. You pay online once your shoot is done.' },
  { q: 'When will I get my photos?', a: 'Your edited photos are delivered within 48 hours and can be downloaded directly from the app.' },
]

export const footerLinks = {
  Information: ['About Us', 'Contact Us', 'Become a Partner', "FAQ's"],
  'Useful Links': ['Privacy policy', 'Terms and conditions', 'Pro Login', 'Photo Editor Login'],
}
