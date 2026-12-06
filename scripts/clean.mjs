import fs from 'fs';
const dir = process.argv[2];
let m = fs.readFileSync(dir + '/main.jsx', 'utf8');
let r = fs.readFileSync(dir + '/rest.jsx', 'utf8');
const clean = (s) => s.replace(/<!--[\s\S]*?-->/g, '').replace(/<template[^>]*><\/template>/g, '');
m = clean(m); r = clean(r);
const sub = 'Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit';
const rep = (pairs) => { for (const [a, b] of pairs) { if (!m.includes(a) && !r.includes(a)) console.error('MISSING', a.slice(0, 50)); m = m.split(a).join(b); r = r.split(a).join(b); } };
const section = (id, fn) => { const i = m.indexOf(`<section id="${id}"`); const j = m.indexOf('</section>', i) + 10; m = m.slice(0, i) + fn(m.slice(i, j)) + m.slice(j); };
section('services', s => s.replace(sub, 'What we offer to make your stay comfortable'));
section('portfolio', s => s.replace(sub, 'A glimpse of our rooms and facilities').split('Lorem ipsum, dolor sit').join('The Royal Orbit'));
section('team', s => s.replace(sub, 'The people who make your stay special'));
section('testimonials', s => s.replace(sub, 'What our guests say'));
rep([
  ['Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.', 'Call us now to reserve your room at The Royal Orbit. Comfort, hospitality and great value, just ₹1200 per night.'],
  ['We are team of talented designers making websites with Bootstrap', 'Comfortable rooms, free Wi-Fi and free parking at just ₹1200 per night in the heart of Saharanpur.'],
  ['<span>Eum ipsam laborum deleniti </span><strong>velit pariatur architecto aut nihil</strong>', '<span>Why choose </span><strong>The Royal Orbit</strong>'],
  ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit', 'Clean rooms, friendly staff and a convenient location near Court Road, Saharanpur.'],
  ['Non consectetur a erat nam at lectus urna duis?', 'Are the rooms clean and comfortable?'],
  ['Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida.', 'Yes. Every room is cleaned and sanitized regularly and is well furnished for a restful stay.'],
  ['Feugiat scelerisque varius morbi enim nunc faucibus a pellentesque?', 'Is the hotel in a convenient location?'],
  ['Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices.', 'We are at Chabara Complex, near Parsvnath Plaza, Court Road, Saharanpur.'],
  ['Dolor sit amet consectetur adipiscing elit pellentesque?', 'Is parking available?'],
  ['Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci. Faucibus pulvinar elementum integer enim.', 'Yes, free parking is available for all our guests.'],
  ['Voluptatem dignissimos provident quasi corporis voluptas', 'Quality you can count on'],
  ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 'We take pride in the comfort, cleanliness and service we give every guest.'],
  ['<span>HTML</span>', '<span>Cleanliness</span>'], ['<span>CSS</span>', '<span>Comfort</span>'],
  ['<span>JavaScript</span>', '<span>Hospitality</span>'], ['<span>Photoshop</span>', '<span>Value for Money</span>'],
  ['Lorem Ipsum', 'Comfortable Rooms'], ['Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi', 'Spacious, clean and well-furnished rooms for a restful stay.'],
  ['Sed ut perspici', 'Free Wi-Fi'], ['Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore', 'High-speed internet for all our guests, free of charge.'],
  ['Magni Dolores', 'Free Parking'], ['Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia', 'Safe and convenient parking for your vehicle.'],
  ['Nemo Enim', '24/7 Support'], ['At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis', 'Our team is available around the clock to help you.'],
  ['<h3>Call To Action</h3>', '<h3>Book Your Stay Today</h3>'],
  ['<a className="cta-btn align-middle" href="#">Call To Action</a>', '<a className="cta-btn align-middle" href="tel:+918865832516">Call Now</a>'],
  ['Explicabo voluptatem mollitia et repellat qui dolorum quasi', 'Leads The Royal Orbit with a focus on guest comfort.'],
  ['Aut maiores voluptates amet et quis praesentium qui senda para', 'Makes sure every booking runs smoothly.'],
  ['Quisquam facilis cum velit laborum corrupti fuga rerum quia', 'Keeps our facilities and services running well.'],
  ['Dolorum tempora officiis odit laborum officiis et et accusamus', 'Takes care of billing and guest accounts.'],
  ['Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.', 'Clean and comfortable rooms at a very fair price. The staff were friendly and helpful throughout our stay.'],
  ['Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.', 'Great location near Court Road and very good value. Free Wi-Fi and parking made things easy.'],
  ['Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim.', 'A peaceful stay with warm hospitality. Check-in was quick and the rooms were spotless.'],
  ['Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore illum veniam.', 'Comfortable beds, good service and 24/7 support. I would happily stay here again.'],
  ['Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam enim culpa labore duis sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.', 'Affordable, well kept and easy to find. A good choice for both business and leisure trips.'],
  ['Cras fermentum odio eu feugiat lide par naso tierra videa magna derita valies', 'Follow us on social media for the latest updates and offers.'],
  ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStrlh16-6p2ldijcv8yGQWHKwk598Qv8JSyg&s', '/assets/img/team/team-1.jpg'],
]);
fs.writeFileSync(dir + '/main2.jsx', m); fs.writeFileSync(dir + '/rest2.jsx', r);
// leftover latin check
const all = m + r;
for (const w of ['Lorem', 'ipsum', 'dolor', 'consectetur', 'velit', 'eiusmod', 'aliqua', 'Duis', 'quibusdam', 'Necessitatibus']) if (all.includes(w)) console.error('LEFTOVER', w);
